// Exporta um mundo para o SillyTavern: cartão do Narrador (PNG com chunks "chara" V2 e "ccv3" V3,
// lorebook embutido) e World Info avulso, direto na pasta de dados do SillyTavern.
// Uso: node tools/exportar-sillytavern.mjs <mundo> "<SillyTavern>/data/default-user"
// A fonte de cada mundo é worlds/<mundo>/sillytavern.mjs (formato no fim deste arquivo).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { crc32 } from 'node:zlib';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const [mundo, destino] = process.argv.slice(2);
if (!mundo || !destino) { console.error('uso: node tools/exportar-sillytavern.mjs <mundo> <data/default-user>'); process.exit(1); }
// Com o SillyTavern aberto, ele regrava o cartão com a cópia antiga que tem na memória.
const stAberto = await fetch('http://127.0.0.1:8000', { signal: AbortSignal.timeout(1500) }).then(() => true, () => false);
if (stAberto) { console.error('Feche o SillyTavern antes de exportar (ele sobrescreve o cartão com a versão antiga da memória).'); process.exit(1); }
const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fonte = (await import(pathToFileURL(join(raiz, 'worlds', mundo, 'sillytavern.mjs')).href)).default;

// Conferências que dá para fazer por código (o resto é da revisão).
const erros = [];
fonte.entradas.forEach((e, i) => {
  if (!e.comment) erros.push(`entrada ${i} sem comment`);
  if (!e.constant && !(e.keys?.length)) erros.push(`"${e.comment}": não é constante e não tem keys`);
  if (e.secondary?.length && !(e.keys?.length)) erros.push(`"${e.comment}": secondary sem keys`);
  if (!e.content?.trim()) erros.push(`"${e.comment}": sem conteúdo`);
  for (const k of [...(e.keys ?? []), ...(e.secondary ?? [])]) {
    if (k.startsWith('/')) {
      try { const m = k.match(/^\/(.*)\/([a-z]*)$/s); new RegExp(m[1], m[2]); } catch { erros.push(`"${e.comment}": regex inválida ${k}`); }
    } else if (k.length < 3 || /^\d+$/.test(k)) erros.push(`"${e.comment}": key curta ou numérica demais "${k}"`);
  }
  if (e.logic && !['and_any', 'and_all'].includes(e.logic)) erros.push(`"${e.comment}": logic inválida`);
  // A linha de estado aparece em toda resposta: chave de assunto que casa com ela ativa a entrada sempre.
  // Chaves de dia (regex com "Dia") são feitas para casar com ela e ficam de fora do teste.
  if (!e.constant && fonte.linha_estado) {
    for (const k of [...(e.keys ?? []), ...(e.secondary ?? [])]) {
      if (k.startsWith('/') && k.includes('Dia')) continue;
      let re;
      if (k.startsWith('/')) { const m = k.match(/^\/(.*)\/([a-z]*)$/s); re = new RegExp(m[1], m[2]); }
      else re = new RegExp(`(?:^|\\W)${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|\\W)`, 'i'); // como o "palavra inteira" do ST
      if (re.test(fonte.linha_estado)) erros.push(`"${e.comment}": a chave ${k} casa com a linha de estado`);
    }
  }
});
const constTokens = Math.round(fonte.entradas.filter(e => e.constant).reduce((s, e) => s + e.content.length, 0) / 3.5);
if (erros.length) { console.error('ERROS:\n- ' + erros.join('\n- ')); process.exit(1); }

const book = {
  name: fonte.livro,
  entries: fonte.entradas.map((e, i) => ({
    id: i, keys: e.keys ?? [], secondary_keys: e.secondary ?? [], comment: e.comment, content: e.content,
    constant: !!e.constant, selective: !!e.secondary?.length, insertion_order: e.order ?? 100, enabled: true,
    position: 'before_char', case_sensitive: false, use_regex: false, extensions: {},
  })),
};
const dados = {
  name: fonte.nome, description: fonte.descricao, personality: '', scenario: fonte.cenario,
  first_mes: fonte.first_mes, mes_example: '', alternate_greetings: [],
  creator_notes: 'Gerado por tools/exportar-sillytavern.mjs. O lorebook contém entradas seladas: o jogador não deve abri-lo.',
  system_prompt: fonte.system_prompt, post_history_instructions: fonte.pos_historia ?? '',
  tags: [mundo], creator: 'oficina', character_version: '1',
  extensions: { world: fonte.livro }, // sem character_book embutido: o livro fica só no World Info, com todas as opções
};
// O SillyTavern guarda no cartão qual foi a última conversa ("chat"). Sem isso, ao reexportar,
// ele abre uma conversa vazia e o jogador acha que perdeu a dele. Copiamos do cartão atual.
function lerChara(arquivo) {
  if (!existsSync(arquivo)) return null;
  const b = readFileSync(arquivo);
  for (let p = 8; p + 8 <= b.length;) {
    const len = b.readUInt32BE(p), tipo = b.toString('latin1', p + 4, p + 8);
    if (tipo === 'tEXt') {
      const d = b.subarray(p + 8, p + 8 + len), z = d.indexOf(0);
      if (d.toString('latin1', 0, z) === 'chara') {
        try { return JSON.parse(Buffer.from(d.toString('latin1', z + 1), 'base64').toString('utf8')); } catch { return null; }
      }
    }
    p += 12 + len;
  }
  return null;
}
const anterior = lerChara(join(destino, 'characters', `${fonte.nome}.png`));
const manter = anterior?.chat ? { chat: anterior.chat, create_date: anterior.create_date } : {};
const v2 = { ...manter, spec: 'chara_card_v2', spec_version: '2.0', data: dados };
const v3 = { ...manter, spec: 'chara_card_v3', spec_version: '3.0', data: { ...dados, group_only_greetings: [], assets: [] } };

function chunk(tipo, conteudo) {
  const len = Buffer.alloc(4); len.writeUInt32BE(conteudo.length);
  const td = Buffer.concat([Buffer.from(tipo, 'latin1'), conteudo]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td) >>> 0);
  return Buffer.concat([len, td, crc]);
}
const tEXt = (k, obj) => chunk('tEXt', Buffer.concat([Buffer.from(k + '\0', 'latin1'),
  Buffer.from(Buffer.from(JSON.stringify(obj), 'utf8').toString('base64'), 'latin1')]));

const avatarMundo = join(raiz, 'worlds', mundo, 'avatar.png');
const base = readFileSync(existsSync(avatarMundo) ? avatarMundo : join(destino, '..', '..', 'default', 'content', 'user-default.png'));
const iend = base.lastIndexOf(Buffer.from('IEND', 'latin1')) - 4;
const png = Buffer.concat([base.subarray(0, iend), tEXt('chara', v2), tEXt('ccv3', v3), base.subarray(iend)]);

// World Info avulso (formato do SillyTavern). Ele é o que o chat usa de fato, pelo extensions.world.
// Constantes ficam no topo (nunca mudam). As que ligam e desligam vão para perto do fim (@D 2):
// mudar o topo obriga o modelo a reler a conversa inteira (Gemma usa SWA, sem context shift).
const wi = { entries: Object.fromEntries(fonte.entradas.map((e, i) => [i, {
  uid: i, key: e.keys ?? [], keysecondary: e.secondary ?? [], comment: e.comment, content: e.content,
  constant: !!e.constant, vectorized: false, selective: !!e.secondary?.length, selectiveLogic: e.logic === 'and_all' ? 3 : 0,
  addMemo: true, order: e.order ?? 100, position: e.constant ? 0 : 4, disable: false, excludeRecursion: true,
  preventRecursion: true, delayUntilRecursion: false, probability: 100, useProbability: true,
  depth: 2, group: '', groupOverride: false, groupWeight: 100, scanDepth: null, caseSensitive: false,
  matchWholeWords: true, useGroupScoring: null, automationId: '', role: e.constant ? null : 0,
  sticky: e.sticky ?? 0, cooldown: e.cooldown ?? 0, delay: e.delay ?? 0, displayIndex: i,
}])) };

mkdirSync(join(destino, 'characters'), { recursive: true });
mkdirSync(join(destino, 'worlds'), { recursive: true });
writeFileSync(join(destino, 'characters', `${fonte.nome}.png`), png);
writeFileSync(join(destino, 'worlds', `${fonte.livro}.json`), JSON.stringify(wi, null, 2));
console.log(`ok: "${fonte.nome}" com ${fonte.entradas.length} entradas (${fonte.entradas.filter(e => e.constant).length} constantes, ~${constTokens} tokens sempre no contexto)`);

/* Formato de worlds/<mundo>/sillytavern.mjs:
export default {
  nome, livro, descricao, cenario, system_prompt, first_mes,
  entradas: [{ comment, content, keys?, secondary?, logic? ('and_any' padrão | 'and_all'), constant?, order?, delay?, sticky?, cooldown? }],
  // keys que começam com / são regex (/padrão/flags). Recursão desligada: uma entrada não ativa outra.
};
Coloque um worlds/<mundo>/avatar.png para ter imagem própria no cartão. */
