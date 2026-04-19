/**
 * DATA-ADAPTER.JS - Abstraction layer
 * ======================================
 * Ngăn cách giữa data structure và game logic.
 * Nếu sau này đổi schema data (vd `sentence` → `prompt`, hoặc thêm `hint`),
 * chỉ cần sửa file này — game.js/teacher.js không đụng.
 *
 * ⭐ FLATTENING LOGIC ⭐
 *   - Data gốc có thể chứa `sentences: [s1, s2, s3]` (nhiều variations per từ)
 *   - Adapter TỰ ĐỘNG flatten: 8 adjectives × 3 sentences = 24 câu hỏi
 *   - getCount() trả về 24, getByIndex(i) trả về 1 câu cụ thể
 *   - Game logic không cần biết về `sentences[]` — luôn nhận từng câu riêng biệt
 *   - Kết hợp với CONFIG.game.shuffleQuestions → mix các variations không liên tiếp
 */

const DataAdapter = (function () {

  const BLANK_MARKER = '_____';

  // ── Flattened cache (build once on first access) ──
  let _flat = null;

  function _buildFlat() {
    if (_flat) return _flat;
    _flat = [];
    QUESTIONS.forEach(raw => {
      if (Array.isArray(raw.sentences) && raw.sentences.length > 0) {
        // Expand each sentence into a separate question entry
        raw.sentences.forEach(s => {
          _flat.push(Object.assign({}, raw, { sentence: s }));
        });
      } else if (raw.sentence) {
        // Single-sentence entry — use as-is
        _flat.push(raw);
      }
    });
    return _flat;
  }

  function getAll()      { return _buildFlat(); }
  function getCount()    { return _buildFlat().length; }
  function getByIndex(i) { return _buildFlat()[i] || null; }

  /**
   * Lấy mảng 4 choices (shuffled) từ 1 question.
   * Đảm bảo có 1 correct + wrongs, nhưng an toàn nếu data thiếu.
   */
  function getChoices(q) {
    const correct = q.correct || '';
    const wrongs  = Array.isArray(q.wrongs) ? q.wrongs : [];
    const pool = [correct, ...wrongs].filter(Boolean);
    return shuffle(pool);
  }

  function getCorrect(q)  { return q.correct || ''; }
  function getSentence(q) { return q.sentence || ''; }
  function getMeaning(q)  { return q.meaning || ''; }
  function getAnimKey(q)  { return q.animKey || null; }

  /**
   * Tách sentence thành { before, after } quanh BLANK_MARKER.
   */
  function splitSentence(q) {
    const s = q.sentence || '';
    const idx = s.indexOf(BLANK_MARKER);
    if (idx < 0) return { before: s, after: '' };
    return {
      before: s.substring(0, idx),
      after:  s.substring(idx + BLANK_MARKER.length)
    };
  }

  function isCorrect(q, chipText) {
    return (q.correct || '').trim() === (chipText || '').trim();
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  return {
    BLANK_MARKER,
    getAll, getCount, getByIndex,
    getChoices, getCorrect, getSentence, getMeaning, getAnimKey,
    splitSentence, isCorrect,
    shuffle
  };
})();
