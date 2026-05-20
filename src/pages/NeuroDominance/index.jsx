// ============================================================
// NeuroDominance™ Deck — React Router v6 page component
// Drop this folder into src/pages/NeuroDominance/ and wire as
// a child route under /dashboard. See README.md in this folder.
// ============================================================
import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import './NeuroDominance.css';

// ---- assets (served from public/images/nd/) ----
const BASE = import.meta.env.BASE_URL;
const MOTIF_RADIAL = `${BASE}images/nd/motif-0.png`;
const MOTIF_STRIP  = `${BASE}images/nd/motif-1.jpg`;
const MOTIF_ORNATE = `${BASE}images/nd/motif-2.jpg`;
const MOTIF_DECL   = `${BASE}images/nd/motif-3.jpg`;

// ---- EPIC suit config ----
const EPIC = {
  E: { sym: '♦', col: '#E85050', bar: 'linear-gradient(90deg,#8B0000,#CC3333,#E85050,#CC3333,#8B0000)', letter: 'E', word: 'Expansion' },
  P: { sym: '♠', col: '#D4AF37', bar: 'linear-gradient(90deg,#8B6914,#D4AF37,#F5DC6A,#D4AF37,#8B6914)', letter: 'P', word: 'Power' },
  I: { sym: '♣', col: '#F8F4E3', bar: 'linear-gradient(90deg,#C8C4A3,#F8F4E3,#FFFFF0,#F8F4E3,#C8C4A3)', letter: 'I', word: 'Identity' },
  C: { sym: '♥', col: '#F4C2C2', bar: 'linear-gradient(90deg,#C49898,#F4C2C2,#F8D8D8,#F4C2C2,#C49898)', letter: 'C', word: 'Command' },
};

// ---- 31 cards ----
const CARDS = [
  { n: 0, e: 'I', sec: 'Declaration', title: 'She Is The M.', special: true,
    cmd: `<div style="text-align:center;"><img class="nd-decl-img" src="${MOTIF_DECL}" alt="She Is The M." /></div>`,
    bt: 'She Is The M.',
    ins: 'This deck was built for the woman who already knows she is capable of more and refuses to settle for less. Every card is a command. Every command is a step forward. She does not plateau. She does not shrink. She moves.',
    pv: 'She is the M. You are her.' },
  { n: 1, e: 'I', sec: 'Identity', title: 'Identity Over Outcome',
    cmd: 'Write: <em>"I am the woman who ______."</em><br><br>Closes decisive deals. Leads with calm authority. Scales intelligently.<br><br>Prove it once today.',
    bt: 'Identity Over Outcome',
    ins: 'Identity-based habits are <strong>neurologically more durable</strong> than goal-based habits. The brain protects what it believes you are. Declare who you ARE and your behaviour follows automatically.',
    pv: 'Prove it once today.' },
  { n: 2, e: 'I', sec: 'Identity', title: 'Self-Image Expansion Loop',
    cmd: 'Visualise yourself operating one level higher.<br><br>Ask: "What does she no longer tolerate?"<br><br>Cut one thing that does not belong in her world. Today.',
    bt: 'Self-Image Expansion Loop',
    ins: '<strong>Self-image sets performance ceilings.</strong> Your brain operates within what it believes you are capable of. Expand the image. The ceiling lifts automatically.',
    pv: 'Raise the ceiling. Now.' },
  { n: 3, e: 'I', sec: 'Identity', title: 'Identity Audit',
    cmd: 'Name 3 traits of the leader you are becoming.<br><br>Score today\'s behaviour against each one.<br><br>Close one gap before midnight.',
    bt: 'Identity Audit',
    ins: '<strong>Cognitive dissonance</strong> drives behavioural correction when identity and action are out of sync. Your brain cannot sit comfortably with the gap. Use that discomfort.',
    pv: 'Close one gap today.' },
  { n: 4, e: 'I', sec: 'Identity', title: 'Future Self Embodiment',
    cmd: 'Picture her walking into a boardroom.<br><br>Stand up. Adjust your posture. Match her pace.<br><br>She is not coming. She is already here.',
    bt: 'Future Self Embodiment',
    ins: '<strong>Embodied cognition</strong> research confirms that posture and movement directly influence internal confidence states. Your body does not follow your mind. Your mind follows your body.',
    pv: 'She is already here.' },
  { n: 5, e: 'I', sec: 'Identity', title: 'Standards Reset',
    cmd: 'Raise one non-negotiable today.<br><br>Pricing. Time. The way people speak to you.<br><br>Hold it without explanation.',
    bt: 'Standards Reset',
    ins: 'Behaviour aligns with <strong>perceived baseline standards.</strong> Raise what you consider normal and your output rises with it. No announcement required.',
    pv: 'Upgrade the baseline. Full stop.' },
  { n: 6, e: 'C', sec: 'Command', title: 'Amygdala Labeling Protocol',
    cmd: 'Before any high-stakes moment, say:<br><br><em>"This is activation. Not danger."</em><br><br>Then move.',
    bt: 'Amygdala Labeling Protocol',
    ins: '<strong>Affect labeling</strong> measurably reduces amygdala reactivity and restores prefrontal control. The moment you name what you feel, you interrupt the threat response and take your executive brain back.',
    pv: 'Name it. Move.' },
  { n: 7, e: 'C', sec: 'Command', title: '90-Second Reset',
    cmd: 'Emotionally triggered?<br><br>Wait 90 seconds before you respond.<br><br>Not because you are weak. Because you are strategic.',
    bt: '90-Second Reset',
    ins: 'Emotional chemical surges <strong>peak and clear within 60 to 90 seconds</strong> when not re-triggered. The woman who holds the pause holds the power.',
    pv: 'The pause is the power.' },
  { n: 8, e: 'C', sec: 'Command', title: 'Rejection Immunity Training',
    cmd: 'This week, go looking for a no.<br><br>Ask for the upgrade. Name the price. Make the pitch.<br><br>Every no you absorb makes the next yes easier to reach.',
    bt: 'Rejection Immunity Training',
    ins: '<strong>Graduated exposure</strong> systematically reduces the brain\'s threat sensitivity. You do not build immunity by avoiding discomfort. You build it by choosing it deliberately.',
    pv: 'Go get the no.' },
  { n: 9, e: 'C', sec: 'Command', title: 'Stress Reframe',
    cmd: 'Stop saying: <em>"I\'m nervous."</em><br><br>Start saying: <em>"My body is ready."</em><br><br>Feel what changes.',
    bt: 'Stress Reframe',
    ins: '<strong>Stress reappraisal research</strong> shows performance measurably improves when physiological arousal is interpreted as readiness. The biology is the same. The meaning you assign it is everything.',
    pv: 'Ready. Not rattled.' },
  { n: 10, e: 'C', sec: 'Command', title: 'Controlled Breath Protocol',
    cmd: 'Inhale 4 counts. Hold 4. Exhale 6.<br><br>Five rounds. Before any room that matters.<br><br>This is not relaxation. This is neurological preparation.',
    bt: 'Controlled Breath Protocol',
    ins: 'Extended exhalation <strong>activates parasympathetic regulation</strong> and lowers cortisol. Your breath is the fastest performance tool you own. Use it before you walk through the door.',
    pv: 'Breathe like you have already won.' },
  { n: 11, e: 'P', sec: 'Power', title: '10x Decision Filter',
    cmd: '"If I were already operating at my next level. What would I choose?"<br><br>Choose that.',
    bt: '10x Decision Filter',
    ins: '<strong>Future-self simulation</strong> activates executive planning networks in the prefrontal cortex. Every decision made from your destination rather than your current position moves you closer to it.',
    pv: 'Decide from the top.' },
  { n: 12, e: 'P', sec: 'Power', title: 'Fact vs Interpretation',
    cmd: 'Before you react, ask:<br><br>"Is this fact. Or my story about a fact?"<br><br>Respond to the fact only.',
    bt: 'Fact vs Interpretation',
    ins: 'This question shifts processing from <strong>automatic to analytical thinking.</strong> High performers respond to reality. Not to their feelings about reality.',
    pv: 'Facts only. Then move.' },
  { n: 13, e: 'P', sec: 'Power', title: 'One Hard Thing Rule',
    cmd: 'Before you check your phone, complete one cognitively demanding task.<br><br>Every single day. Without exception.',
    bt: 'One Hard Thing Rule',
    ins: '<strong>Effort-first reward conditioning</strong> strengthens discipline circuitry over time. The brain that earns its reward before seeking it builds execution capacity that the comfort-first brain never will.',
    pv: 'Hard first. Always.' },
  { n: 14, e: 'P', sec: 'Power', title: 'Strategic Constraint',
    cmd: 'Today you have three priorities.<br><br>Three.<br><br>Everything else waits. Precision is not limitation. It is power.',
    bt: 'Strategic Constraint',
    ins: '<strong>Decision fatigue</strong> degrades executive function quality as the day progresses. Fewer decisions made with full capacity outperforms many decisions made on depleted reserves.',
    pv: 'Three. Execute all three.' },
  { n: 15, e: 'P', sec: 'Power', title: 'Deliberate Learning Loop',
    cmd: 'Learn one high-value insight today.<br><br>Then explain it to someone else.<br><br>What you can teach, you own.',
    bt: 'Deliberate Learning Loop',
    ins: '<strong>Teaching accelerates neural consolidation</strong> beyond what passive learning achieves. The act of articulating an idea forces your brain to process it at the level of mastery.',
    pv: 'Learn it. Own it. Lead with it.' },
  { n: 16, e: 'P', sec: 'Power', title: 'Declarative Language Upgrade',
    cmd: 'Remove from today\'s vocabulary:<br><br><em>"Just." "I think." "Sorry but." "Maybe."</em><br><br>Replace them with sentences that start with the point.',
    bt: 'Declarative Language Upgrade',
    ins: '<strong>Direct language</strong> measurably increases perceived competence and reinforces internal authority. Hedging signals doubt to your listener and to your own brain. Precision signals command to both.',
    pv: 'Start with the point. Full stop.' },
  { n: 17, e: 'P', sec: 'Power', title: 'Strategic Pause Protocol',
    cmd: 'Before you respond to anything that matters:<br><br>Pause two seconds. Hold eye contact. Then speak.<br><br>Make them wait. You are worth waiting for.',
    bt: 'Strategic Pause Protocol',
    ins: '<strong>Measured pacing</strong> signals cognitive control and dramatically increases perceived leadership presence. Rushing signals anxiety. The deliberate pause signals authority.',
    pv: 'Take your time. Own the room.' },
  { n: 18, e: 'P', sec: 'Power', title: 'Speak First Challenge',
    cmd: 'In your next meeting, speak early.<br><br>Not to fill silence. To set the frame.<br><br>The first voice shapes the whole conversation.',
    bt: 'Speak First Challenge',
    ins: '<strong>Early contribution</strong> establishes psychological positioning and primes confidence circuits for the duration of the interaction. Position yourself first. Lead from there.',
    pv: 'Speak first. Frame everything.' },
  { n: 19, e: 'P', sec: 'Power', title: 'Controlled Tone Reset',
    cmd: 'Slow your vocal pace slightly.<br><br>End every statement with a downward inflection.<br><br>Authority lives in the landing.',
    bt: 'Controlled Tone Reset',
    ins: '<strong>Vocal tone directly influences</strong> dominance perception in every social context. Upward inflection signals uncertainty. Downward inflection signals command.',
    pv: 'Land every sentence.' },
  { n: 20, e: 'P', sec: 'Power', title: 'Silence as Leverage',
    cmd: 'After your key point: stop talking.<br><br>Let the silence do the work.<br><br>The woman who fills every pause gives her power away.',
    bt: 'Silence as Leverage',
    ins: '<strong>Strategic silence</strong> increases perceived certainty and compels response. The negotiation is won or lost in the quiet after the point is made, not during it.',
    pv: 'Say it once. Then stop.' },
  { n: 21, e: 'E', sec: 'Expansion', title: 'Wealth Familiarity Conditioning',
    cmd: 'Close your eyes. Imagine managing double your current income.<br><br>Hold it for 60 seconds. Feel it as ordinary.<br><br>Familiarity removes the ceiling.',
    bt: 'Wealth Familiarity Conditioning',
    ins: '<strong>Familiarity reduces subconscious resistance</strong> to scale. The brain avoids what feels foreign and gravitates toward what feels normal. Make the bigger number feel like home.',
    pv: 'Make it normal. Then make it real.' },
  { n: 22, e: 'E', sec: 'Expansion', title: 'Pricing Confidence Drill',
    cmd: 'Say your price out loud. Five times. Neutral tone.<br><br>No apology. No upward inflection. No smile to soften it.<br><br>Just the number.',
    bt: 'Pricing Confidence Drill',
    ins: '<strong>Repetition reduces emotional charge</strong> around financial asks. The number feels uncomfortable until it does not. You drill until it is just a fact. Because it is.',
    pv: 'Say it. Mean it. Hold it.' },
  { n: 23, e: 'E', sec: 'Expansion', title: 'Expansion Question',
    cmd: '"What decision would expand me. Not protect me?"<br><br>Choose expansion.',
    bt: 'Expansion Question',
    ins: '<strong>Growth orientation</strong> builds adaptive neural flexibility over time. Every decision made from protection mode reinforces contraction. Every decision made from expansion mode rewires for scale.',
    pv: 'Expand. Always.' },
  { n: 24, e: 'E', sec: 'Expansion', title: 'Scarcity Interruption',
    cmd: 'The moment you hear "what if this fails" in your head, replace it:<br><br>"What capability will I gain?"<br><br>Your brain answers whatever question you give it. Give it better questions.',
    bt: 'Scarcity Interruption',
    ins: 'Reframing <strong>shifts neural processing from threat to growth</strong> mode. The quality of your thinking is determined by the quality of your questions. Ask from abundance.',
    pv: '"What will I gain?"' },
  { n: 25, e: 'E', sec: 'Expansion', title: 'Revenue Visualisation Drill',
    cmd: 'Visualise allocating higher revenue in specific detail.<br><br>The team. The investments. The systems.<br><br>Plan it like it is already yours.',
    bt: 'Revenue Visualisation Drill',
    ins: '<strong>Mental rehearsal activates the same neural circuits</strong> as real experience. The brain that has already managed seven figures is neurologically better prepared to generate them.',
    pv: 'Plan it. Then earn it.' },
  { n: 26, e: 'C', sec: 'Command', title: 'Posture Command',
    cmd: 'Right now:<br><br>Stand tall. Slow every movement down. Controlled gestures.<br><br>Command starts in the body before it reaches the room.',
    bt: 'Posture Command',
    ins: '<strong>Posture directly influences internal confidence states</strong> through embodied cognition. Your body does not take instructions from your mind. It gives them.',
    pv: 'Own the space. Own the state.' },
  { n: 27, e: 'C', sec: 'Command', title: 'Movement Reset',
    cmd: 'Before any major decision today, take a three-minute brisk walk.<br><br>Move first. Decide second.',
    bt: 'Movement Reset',
    ins: '<strong>Movement increases blood flow</strong> to executive brain regions. Three minutes of walking activates the prefrontal cortex more effectively than sitting in front of the problem ever will.',
    pv: 'Walk first. Decide sharper.' },
  { n: 28, e: 'C', sec: 'Command', title: 'Micro-Celebration Loop',
    cmd: 'After a win. Stop.<br><br>Do not rush to the next thing.<br><br>Acknowledge what you just did. Your brain is taking notes.',
    bt: 'Micro-Celebration Loop',
    ins: '<strong>Reward recognition strengthens dopamine-based motivation circuits.</strong> The brain repeats the behaviours it rewards. Skip the celebration and you are training it to treat achievement as unremarkable.',
    pv: 'See it. Mark it. Repeat it.' },
  { n: 29, e: 'C', sec: 'Command', title: 'Digital Boundary Command',
    cmd: 'Create one daily window with no notifications.<br><br>Guard it like a board meeting with your most important stakeholder.<br><br>Because it is.',
    bt: 'Digital Boundary Command',
    ins: '<strong>Every interruption reduces cognitive depth</strong> and executive performance. The cost compounds across the day. Deep focus is a competitive advantage. Protect it accordingly.',
    pv: 'Guard your focus. Guard your power.' },
  { n: 30, e: 'I', sec: 'Identity', title: 'Neural Standard Declaration',
    cmd: 'Say it out loud every morning:<br><br><em>"I operate at a higher standard."</em><br><br>Then align one behaviour with it before the day is done.',
    bt: 'Neural Standard Declaration',
    ins: '<strong>Repeated self-directed statements reinforce neural patterning</strong> over time. The standard you declare becomes the standard your brain defends. Declare it like you mean it. Because you do.',
    pv: 'Higher standard. Every day.' },
];

// ---- tabs ----
const TABS = [
  { id: 'cards', label: '♠ The Deck' },
  { id: 'box',   label: '📦 Box' },
  { id: 'ins',   label: '✉️ Insert' },
  { id: 'how',   label: '📖 How To Use' },
  { id: 'abt',   label: '👑 Creator' },
];

// ---- suit filter row ----
const SUITS = [
  { key: 'all', sym: '♠♥♦♣', col: 'var(--nd-gold)', let: null, word: 'All 30' },
  { key: 'E',   sym: '♦', col: 'var(--nd-E)', let: 'E', word: 'Expansion' },
  { key: 'P',   sym: '♠', col: 'var(--nd-P)', let: 'P', word: 'Power' },
  { key: 'I',   sym: '♣', col: 'var(--nd-I)', let: 'I', word: 'Identity' },
  { key: 'C',   sym: '♥', col: 'var(--nd-C)', let: 'C', word: 'Command' },
];

// ---- how-to-use content ----
const STEPS = [
  ['01', 'The Daily Command',
   'Pull one card every morning before anything else gets your attention. Read the command. Make it your standard for that day. Do not negotiate with it. This is how the rewire happens. One non-negotiable decision at a time, before the world gets loud.'],
  ['02', 'The Power Pull',
   'Before the boardroom. Before the pitch. Before you sign, negotiate or lead. Pull from your relevant suit and set your state before you walk through the door. The woman who walks in calibrated wins before she speaks.'],
  ['03', 'The Full Recalibration',
   'Some seasons are heavy. You do not need motivation. You need to reset from the ground up. Work all four suits in sequence. Identity. Command. Power. Expansion. You come out the other side sharper, clearer and completely back in charge.'],
];
const METHODS = [
  ['E', 'Wealth, confidence, territory and every ceiling she is about to break through.'],
  ['P', 'Decisions, language, authority and the presence that fills every room she enters.'],
  ['I', 'Who she is, what she stands for and everything she stopped settling for.'],
  ['C', 'Her state, her breath, her nervous system. Unshakeable under any pressure.'],
];

// ============================================================
// Sub-components
// ============================================================

function PageHeader() {
  return (
    <div className="nd-ph">
      <div className="nd-spin-wrap">
        <img className="nd-spin-img" src={MOTIF_RADIAL} alt="" />
      </div>
      <p className="nd-ph-eye">Mumbossador™ Presents</p>
      <h1 className="nd-ph-title nd-foil">The NeuroDominance™ Deck</h1>
      <p className="nd-ph-sub">The EPIC Method. 30 Commands. Four Disciplines. One Standard.</p>
    </div>
  );
}

function Tabs({ active, onChange }) {
  return (
    <div className="nd-mtabs">
      {TABS.map(t => (
        <div key={t.id}
             className={'nd-mt' + (active === t.id ? ' on' : '')}
             onClick={() => onChange(t.id)}>
          {t.label}
        </div>
      ))}
    </div>
  );
}

function EpicBar({ filter, onFilter }) {
  return (
    <div className="nd-epic-bar">
      <div className="nd-epic-title-row">
        <span className="nd-epic-word nd-foil">EPIC</span>
      </div>
      <div className="nd-epic-suits-row">
        {SUITS.map(s => (
          <div key={s.key}
               className={'nd-ep' + (filter === s.key ? ' on' : '')}
               onClick={() => onFilter(s.key)}>
            <span className="nd-ep-sym" style={{ color: s.col }}>{s.sym}</span>
            {s.let && <span className="nd-ep-let" style={{ color: s.col }}>{s.let}</span>}
            <span className="nd-ep-word">{s.word}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardFront({ card, flipped }) {
  const E = EPIC[card.e];
  const isDecl = card.n === 0;
  const pad = String(card.n).padStart(2, '0');
  return (
    <div className={'nd-cface nd-cf ' + (flipped ? 'hidden' : 'visible')}>
      <div className="nd-cf-body">
        <div className="nd-cf-suit-bar" style={{ background: E.bar }}></div>

        {!isDecl && (
          <div className="nd-cpip tl">
            <span style={{ color: E.col, fontSize: '18px', lineHeight: 1 }}>{E.sym}</span>
            <span style={{ color: E.col, fontFamily: "'orangeAvenue', serif", fontSize: '8px' }}>{pad}</span>
          </div>
        )}
        {!isDecl && (
          <div className="nd-cpip br">
            <span style={{ color: E.col, fontSize: '18px', lineHeight: 1 }}>{E.sym}</span>
          </div>
        )}

        <div className="nd-cf-meta">
          <span className="nd-cf-sec">{card.sec}</span>
        </div>

        {!isDecl && <div className="nd-csym" style={{ color: E.col }}>{E.sym}</div>}
        {!isDecl && (
          <div className="nd-cepic-row">
            <span className="nd-cepic-let" style={{ color: E.col }}>{E.letter}</span>
            <span className="nd-cepic-word">{E.word}</span>
          </div>
        )}

        <div className="nd-ctitle nd-foil">{card.title}</div>
        <div className="nd-mrule"><div className="nd-mpip"></div></div>
        <p className="nd-clabel">Your Command</p>
        <div className="nd-ccmd" dangerouslySetInnerHTML={{ __html: card.cmd }}></div>

        <p className="nd-cfhint">↻ Flip for Neuro Insight</p>
      </div>
    </div>
  );
}

function CardBack({ card, flipped }) {
  const E = EPIC[card.e];
  const isDecl = card.n === 0;
  return (
    <div className={'nd-cface nd-cb ' + (flipped ? 'visible' : 'hidden')}>
      <div className="nd-cb-base"></div>
      <div className="nd-cb-spin"><img src={MOTIF_RADIAL} alt="" /></div>

      {!isDecl && <span className="nd-cb-corner tl" style={{ color: E.col }}>{E.sym}</span>}
      {!isDecl && <span className="nd-cb-corner br" style={{ color: E.col }}>{E.sym}</span>}
      <div className="nd-gb t"></div>
      <div className="nd-gb b"></div>

      <div className="nd-cb-cnt">
        <div className="nd-cb-wm"><img src={MOTIF_RADIAL} alt="" /></div>
        <p className="nd-cb-nlabel">Neuro Insight</p>
        <h3 className="nd-cb-ntitle">{card.bt}</h3>
        <div className="nd-cb-rule"></div>
        <p className="nd-cb-insight" dangerouslySetInnerHTML={{ __html: card.ins }}></p>
        <p className="nd-cb-prove nd-foil">{card.pv}</p>
        <div className="nd-cb-motif-bottom"><img src={MOTIF_STRIP} alt="" /></div>
      </div>
    </div>
  );
}

function DeckPanel() {
  const [filter, setFilter] = useState('all');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filtered = useMemo(
    () => filter === 'all' ? CARDS : CARDS.filter(c => c.e === filter),
    [filter]
  );
  useEffect(() => { setIdx(0); setFlipped(false); }, [filter]);

  const card = filtered[idx] || filtered[0];

  return (
    <div className="nd-mpanel">
      <EpicBar filter={filter} onFilter={setFilter} />

      <div className="nd-cstage">
        <div className="nd-cwrap" onClick={() => setFlipped(f => !f)}>
          <CardFront card={card} flipped={flipped} />
          <CardBack  card={card} flipped={flipped} />
        </div>
      </div>

      <p className="nd-fhint">tap to flip</p>

      <div className="nd-selwrap">
        <p className="nd-sellabel">Navigate All {filtered.length} Card{filtered.length !== 1 ? 's' : ''}</p>
        <div className="nd-selgrid">
          {filtered.map((c, i) => {
            const E = EPIC[c.e];
            return (
              <div key={c.n}
                   className={'nd-sb' + (i === idx ? ' on' : '')}
                   onClick={() => { setIdx(i); setFlipped(false); }}>
                <span className="nd-sb-pip" style={{ color: E.col }}>{E.sym}</span>
                {String(c.n).padStart(2, '0')}
              </div>
            );
          })}
        </div>
      </div>

      <div className="nd-bfoot">
        <div className="nd-bfline"></div>
        <div className="nd-motif-footer"><img src={MOTIF_STRIP} alt="" /></div>
        <p className="nd-bftag">Built to expand. Not to shrink.</p>
      </div>
    </div>
  );
}

function BoxPanel() {
  return (
    <div className="nd-mpanel">
      <div className="nd-bwrap">
        <p className="nd-blbl">Front Cover</p>
        <div className="nd-boxf">
          <div className="nd-boxf-bg"></div>
          <div className="nd-boxf-spin"><img src={MOTIF_RADIAL} alt="" /></div>
          <div className="nd-box-motif-strip"><img src={MOTIF_STRIP} alt="" /></div>
          <div className="nd-gb t"></div>
          <div className="nd-gb b"></div>

          <div className="nd-boxf-c">
            <p className="nd-bf-brand">Mumbossador™</p>
            <div className="nd-bf-spin"><img src={MOTIF_RADIAL} alt="" /></div>
            <div className="nd-bf-epic">EPIC</div>
            <div className="nd-bf-epic-row">
              <span style={{ fontSize: '20px', color: 'var(--nd-E)' }}>♦</span>
              <span style={{ fontSize: '20px', color: 'var(--nd-P)' }}>♠</span>
              <span style={{ fontSize: '20px', color: 'var(--nd-I)' }}>♣</span>
              <span style={{ fontSize: '20px', color: 'var(--nd-C)' }}>♥</span>
            </div>
            <p className="nd-bf-the">The</p>
            <div className="nd-bf-main nd-foil">NeuroDominance™</div>
            <div className="nd-bf-deck">DECK</div>
            <div className="nd-dcl">
              <div className="nd-d" style={{ width: '5px',  height: '7px',  opacity: .3 }}></div>
              <div className="nd-d" style={{ width: '8px',  height: '11px', opacity: .6 }}></div>
              <div className="nd-d" style={{ width: '11px', height: '15px', opacity: 1  }}></div>
              <div className="nd-d" style={{ width: '8px',  height: '11px', opacity: .6 }}></div>
              <div className="nd-d" style={{ width: '5px',  height: '7px',  opacity: .3 }}></div>
            </div>
            <p className="nd-bf-desc">30 Neuroscience-Based Commands<br />for Power, Precision and Wealth</p>
            <p className="nd-bf-tag">Rewire · Dominate · Repeat</p>
          </div>
        </div>

        <p className="nd-blbl">Spine</p>
        <div className="nd-spine">
          <div className="nd-se l"></div>
          <div className="nd-se r"></div>
          <span className="nd-sptxt" style={{ letterSpacing: '4px' }}>EPIC Method</span>
          <span className="nd-sps">♦</span>
          <span className="nd-sptxt" style={{ letterSpacing: '3px' }}>NeuroDominance™ Deck</span>
        </div>

        <p className="nd-blbl">Back Cover</p>
        <div className="nd-boxbk">
          <div className="nd-bb-bg"></div>
          <div className="nd-bb-motif"><img src={MOTIF_STRIP} alt="" /></div>
          <div className="nd-gb t"></div>
          <div className="nd-gb b"></div>
          <div className="nd-bb-in">
            <div className="nd-bb-wm-wrap"><img src={MOTIF_RADIAL} alt="" /></div>
            <p className="nd-bb-body">
              She walks into the room and people feel it before she speaks.<br />
              She is soft. She is sharp. She is completely in charge of herself.<br /><br />
              The NeuroDominance™ Deck is the science behind that woman. Thirty commands built on real neuroscience for women who are already performing and refuse to plateau. This is the work behind the work.
            </p>
            <div className="nd-bb-lw">
              <p className="nd-bb-lt">Inside This Box</p>
              <ul className="nd-bb-li">
                <li>30 Command Cards on the EPIC Method: Expansion ♦, Power ♠, Identity ♣ and Command ♥</li>
                <li>Card front carries your neuroscience command for that day or moment</li>
                <li>Card back delivers the science that makes it stick</li>
                <li>How To Use guide with three deployment methods</li>
                <li>For women building six to eight figure futures without dimming a single watt</li>
              </ul>
            </div>
            <div className="nd-bb-ft">
              <div>
                <p className="nd-bb-nm">Chichi Chikezie-Morris</p>
                <p className="nd-bb-nm" style={{ opacity: .26, fontStyle: 'italic' }}>Mumboss-in-Chief™</p>
              </div>
              <p className="nd-bb-wb">mumbossador.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsertPanel() {
  return (
    <div className="nd-mpanel">
      <div className="nd-shell nd-ins-bg">
        <div className="nd-ins-motif-bg"><img src={MOTIF_ORNATE} alt="" /></div>
        <div className="nd-gb t"></div>
        <div className="nd-gb b"></div>
        <div className="nd-sbody">
          <p className="nd-ins-eye">A Note From Mumbossador™</p>
          <div className="nd-ins-spin"><img src={MOTIF_RADIAL} alt="" /></div>
          <h2 className="nd-ins-h">
            You Know<br />
            <span className="nd-foil">Exactly Who You Are.</span><br />
            Now Your Brain Does Too.
          </h2>
          <div className="nd-rule nd-ins-rule"><div className="nd-rpip"></div></div>
          <p className="nd-ins-body">
            Stop asking if you are ready. You always were.<br /><br />
            You are here because you are serious. You have already done the work that most women are still planning to do. You have made the hard calls. You have sat in rooms where you were the most prepared person there. You have built something real, often while nobody was watching.<br /><br />
            <em>What you are holding is not a card deck. It is your brain's new operating standard.</em><br /><br />
            Your brain processes thousands of decisions every single day. Without the right inputs it defaults to safe. To small. To the version of you that was built for where you started, not where you are going. These thirty commands change that. They give your brain the programming it needs to choose bold, choose expansion and choose you. Every time.<br /><br />
            Pull one in the morning. Pull one before you walk into a room that needs your full weight. Pull one when you need to remember that <em>you were not built for average.</em>
          </p>
          <div className="nd-ins-pq">
            <p>
              Stop asking if you are ready. You always were.<br /><br />
              The woman you are becoming is already waiting.<br /><br />
              Build her life now. Physically. Mentally. Financially. Spiritually.<br /><br />
              <strong>Built to expand. Not to shrink.</strong>
            </p>
          </div>
          <div className="nd-ins-motif-strip"><img src={MOTIF_STRIP} alt="" /></div>
          <div className="nd-ins-sign">
            <p className="nd-ins-sn">Chichi Chikezie-Morris</p>
            <p className="nd-ins-st">Mumboss-in-Chief™ at Mumbossador™</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HowPanel() {
  return (
    <div className="nd-mpanel">
      <div className="nd-shell nd-how-bg">
        <div className="nd-how-motif"><img src={MOTIF_RADIAL} alt="" /></div>
        <div className="nd-gb t"></div>
        <div className="nd-gb b"></div>
        <div className="nd-sbody">
          <p className="nd-how-eye">NeuroDominance™</p>
          <h2 className="nd-how-h nd-foil">Three Ways.<br />One Standard.</h2>
          <p className="nd-how-sub">You decide what the day needs. The deck delivers.</p>
          <div className="nd-rule"><div className="nd-rpip"></div></div>
          <div className="nd-steps">
            {STEPS.map(([n, t, c]) => (
              <div className="nd-stp" key={n}>
                <div className="nd-sn">{n}</div>
                <div>
                  <p className="nd-stt">{t}</p>
                  <p className="nd-stc">{c}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="nd-rule"><div className="nd-rpip"></div></div>
          <p className="nd-how-method-lbl">The EPIC Method</p>
          <div className="nd-egrid">
            {METHODS.map(([k, desc]) => {
              const E = EPIC[k];
              return (
                <div className="nd-eg" key={k}>
                  <div className="nd-eg-h">
                    <span className="nd-eg-sym" style={{ color: E.col }}>{E.sym}</span>
                    <span className="nd-eg-let" style={{ color: E.col }}>{E.letter}</span>
                    <span className="nd-eg-n">{E.word}</span>
                  </div>
                  <p className="nd-eg-d">{desc}</p>
                </div>
              );
            })}
          </div>
          <div className="nd-hclose">
            <p>"Your brain is deciding who you are every single day. These cards make sure it decides correctly."</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPanel() {
  return (
    <div className="nd-mpanel">
      <div className="nd-shell nd-abt-bg">
        <div className="nd-abt-motif"><img src={MOTIF_RADIAL} alt="" /></div>
        <div className="nd-gb t"></div>
        <div className="nd-gb b"></div>
        <div className="nd-sbody">
          <p className="nd-abt-eye">The Woman Behind The Deck</p>
          <div className="nd-abt-av">CC</div>
          <h2 className="nd-abt-n nd-foil">Chichi Chikezie-Morris</h2>
          <p className="nd-abt-t">Mumboss-in-Chief™</p>
          <div className="nd-rule"><div className="nd-rpip"></div></div>
          <p className="nd-abt-body">
            Chichi Chikezie-Morris is a creative visionary, product architect and the founder of Mumbossador™.<br /><br />
            She started with a question the world had not bothered to ask: <strong>what if the women society underestimates most are actually the most powerful ones in the room?</strong><br /><br />
            Mumbossador™ was built on one conviction. Women, and especially mothers, do not become less when life presents its challenges. They become more. They lead differently. They build differently. They play the long game because they are already running it in every single area of their lives simultaneously.<br /><br />
            Her professional background in academic research funding means she knows the difference between science and noise. Every command in this deck is grounded in evidence. Every card earns its place.<br /><br />
            She is a firm believer in harnessing the creative power women embody to revolutionise society and ensure every woman exists in the realm of her highest potential. In a world that programmes women to shrink, Chichi builds tools that do the opposite. She builds for women who <strong>already know who they are</strong> and want the science to match their ambition to their execution. The NeuroDominance™ Deck is her most powerful work. Not because of what it tells women. Because of what it reminds them. <strong>The time is NOW.</strong>
          </p>
          <div className="nd-abt-q">
            <p>"Every woman carries the creative power to revolutionise her world. The question was never whether she was capable. The question was whether she had the tools. The time is NOW."</p>
            <cite>Chichi Chikezie-Morris, Mumboss-in-Chief™</cite>
          </div>
          <div className="nd-abt-m">
            <p className="nd-abt-ml">The Mission</p>
            <p>Women belong at every table where leadership happens, where innovation is born and where the future of this planet gets decided. We carry the creative power. We always have. This deck exists to make sure we walk in, sit down and build the world we actually want to live in.</p>
          </div>
          <div className="nd-abt-motif-strip"><img src={MOTIF_STRIP} alt="" /></div>
          <div className="nd-abt-foot">
            <p className="nd-abt-foot-lbl">EPIC Method</p>
            <p className="nd-abt-foot-suits">♦ ♠ ♣ ♥</p>
            <p className="nd-abt-foot-url">mumbossador.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Default export — drop into your router
// ============================================================
export default function NeuroDominance() {
  const [tab, setTab] = useState('cards');
  const navigate = useNavigate();

  const handleTabChange = (id) => {
    setTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="nd-root">
      <button className="nd-back-btn" onClick={() => navigate('/')}>← Back to Dashboard</button>
      <PageHeader />
      <Tabs active={tab} onChange={handleTabChange} />
      {tab === 'cards' && <DeckPanel />}
      {tab === 'box'   && <BoxPanel />}
      {tab === 'ins'   && <InsertPanel />}
      {tab === 'how'   && <HowPanel />}
      {tab === 'abt'   && <AboutPanel />}
    </div>
  );
}
