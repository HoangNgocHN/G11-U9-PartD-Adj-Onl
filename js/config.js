/**
 * CONFIG.JS - Adjectives Drop Zone
 * =============================
 * Colors, timings, game rules. Adjust here to re-theme without touching logic.
 * Palette = Autumn Warm (light theme, extracted from autumn landscape).
 */

const CONFIG = {
  // ── Game rules ──
  game: {
    shuffleQuestions: true,    // true = shuffle order mỗi game (tránh 3 câu cùng adjective liên tiếp)
    commitMode: 'teacher',     // 'teacher' = wait for teacher Next; 'auto' = auto-advance on correct
    allowReDrag: true          // HS có thể drag chip khác để đổi ý trước khi teacher commit
  },

  // ── Colors (autumn warm palette) ──
  ui: {
    // Backgrounds
    bgGradientTop:    '#f5e6c8',    // cream autumn sky
    bgGradientBottom: '#f2d26b',    // yellow hill
    cardSurface:      '#fffbf2',    // warm white (cloud)
    cardSoft:         '#fcf5e6',    // off-white warm
    cardAlt:          '#f5e6c8',    // cream

    // Text
    textPrimary:      '#5a3a1f',    // dark wood (tree trunk)
    textBody:         '#7a5a3a',    // medium brown
    textMuted:        '#a88a68',    // faded brown

    // Accents
    primaryRed:       '#e8523d',    // maple red — CTA
    primaryRedHover:  '#c43a2e',    // deeper maple
    goldSelected:     '#f5b942',    // golden tree — chip active
    goldTint:         '#fff0d4',    // light golden background

    // Feedback
    correctGreen:     '#8bad3f',    // autumn green (bush)
    correctTint:      '#e4efcc',
    wrongRed:         '#d9623e',    // dark orange maple
    wrongTint:        '#fadcd4',
    warning:          '#f2a03b',    // orange leaf

    // Borders
    borderNormal:     '#e8d9ae',    // path beige
    borderHover:      '#f5b942',    // gold highlight
    borderPlaced:     '#8bad3f'     // green confirmed
  },

  // ── Timings (ms) ──
  timing: {
    chipSnapDuration: 300,
    chipReturnDuration: 350,
    blankPulseDuration: 1800,
    dropFeedbackDuration: 500
  }
};
