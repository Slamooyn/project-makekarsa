import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const prototypeUrl = 'https://www.figma.com/proto/vmSR16ZVqvIfolXNp45ftL/MakeKarsa---Hi-Fi-Prototype?node-id=691-10494&t=Pk7Q7VFKLth03HZM-1&scaling=scale-down&content-scaling=fixed&page-id=691%3A10302&starting-point-node-id=717%3A11693&show-proto-sidebar=1';

const productScreens = [
  { title: 'Simpan ide dan referensi', image: 'idea', description: 'Simpan judul, catatan, dan referensi dalam satu ide. Saat siap kembali, semua bahan sudah ada di tempatnya.' },
  { title: 'Atur jadwal produksi', image: 'plan', description: 'Rencanakan kapan produksi berjalan. Buka kembali ide untuk melihat agenda dan pengingatnya.' },
  { title: 'Cek progres hingga terbit', image: 'steps', description: 'Pecah produksi jadi langkah kecil, cek pekerjaan berikutnya, dan catat saat konten sudah tayang.' },
];

const faq = [
  ['MakeKarsa dirancang untuk siapa?', 'MakeKarsa dirancang untuk mahasiswa yang membuat konten secara individu, misalnya video pendek, vlog kampus, dan proyek kreatif pribadi.'],
  ['Apa bedanya dengan aplikasi catatan?', 'Satu ide di MakeKarsa punya tempat untuk referensi, jadwal, checklist, dan status publikasi. Kamu bisa membuka ide yang sama dan langsung melihat pekerjaan yang tersisa.'],
  ['Apakah MakeKarsa bisa mengedit dan mengunggah video?', 'Kamu tetap merekam, mengedit, dan mengunggah di aplikasi pilihanmu. MakeKarsa membantu mengatur pekerjaan dan mencatat kapan konten sudah tayang.'],
  ['Bagaimana privasi data di aplikasi MakeKarsa?', 'Cara penyimpanan, akses, dan penghapusan data di aplikasi MakeKarsa masih dalam perancangan. Detailnya akan dijelaskan dalam kebijakan privasi sebelum aplikasi dirilis.'],
];

function Logo({ light = false }) {
  return <a className={light ? 'logo logo-light' : 'logo'} href="#beranda" aria-label="MakeKarsa, beranda">
    {light ? <><img src="./media/icon.png" width="34" height="34" alt="" /><span>MakeKarsa</span></> :
      <img src="./media/wordmark.png" width="178" height="45" alt="MakeKarsa" />}
  </a>;
}

function Phone({ file, alt, highPriority = false }) {
  return <div className="phone">
    <img src={'./media/' + file + '.webp'} width="393" height="852" alt={alt}
      loading={highPriority ? 'eager' : 'lazy'} fetchPriority={highPriority ? 'high' : 'auto'} />
  </div>;
}

function Header() {
  const menu = useRef(null);

  useEffect(() => {
    function dismiss(event) {
      if (menu.current?.open && !menu.current.contains(event.target)) menu.current.open = false;
    }

    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, []);

  return <header className="site-header">
    <div className="wrap nav-row">
      <Logo light />
      <nav className="desktop-nav" aria-label="Bagian halaman"><a href="#tentang">Cerita</a><a href="#fitur">Fitur</a><a href="#demo">Simulasi</a><a href="#faq">FAQ</a></nav>
      <div className="nav-actions">
        <a className="button button-light nav-cta" href={prototypeUrl}>Coba demo <span className="button-arrow" aria-hidden="true">↗</span></a>
        <details className="site-menu" ref={menu} onKeyDown={event => {
          if (event.key === 'Escape' && menu.current.open) {
            menu.current.open = false;
            menu.current.querySelector('summary').focus();
          }
        }}>
          <summary>Menu <span className="menu-icon" aria-hidden="true" /></summary>
          <nav aria-label="Navigasi utama">
            {[['Tentang', 'tentang'], ['Fitur', 'fitur'], ['Demo', 'demo'], ['FAQ', 'faq']].map(([label, id]) =>
              <a href={'#' + id} key={id} onClick={() => { menu.current.open = false; }}>{label} <span aria-hidden="true">↗</span></a>
            )}
          </nav>
        </details>
      </div>
    </div>
  </header>;
}

const scenes = [
  { label: 'Ide', title: 'Mulai dari satu referensi.', detail: 'Simpan bahan untuk vlog kampus.', screen: null },
  { label: 'Jadwal', title: 'Cari waktu di sela kuliah.', detail: 'Tentukan kapan mau shooting.', screen: 'plan' },
  { label: 'Checklist', title: 'Lanjut dari langkah terakhir.', detail: 'Cek apa yang sudah selesai.', screen: 'steps' },
];

function HeroPreview() {
  const [index, select] = useState(0);
  const scene = scenes[index];
  return <figure className={'studio-preview scene-' + index}>
    <div key={scene.label} className="studio-scene">
      {scene.screen
        ? <div className="studio-device"><Phone file={scene.screen} alt={'Layar ' + scene.label + ' MakeKarsa'} /></div>
        : <img className="studio-photo" src="./media/creator.webp" width="1050" height="1050" fetchPriority="high" alt="Kreator mahasiswa melihat referensi video di ponsel" />}
    </div>
    <div className="scene-selector" role="group" aria-label="Pilih tahap pembuatan konten">
      {scenes.map((item, i) => <button key={item.label} type="button" aria-pressed={index === i} onClick={() => select(i)}>{item.label}</button>)}
    </div>
    <figcaption className="studio-caption">
      <div aria-live="polite"><strong>{scene.title}</strong><span>{scene.detail}</span></div>
      <button type="button" onClick={() => select((index + 1) % scenes.length)} aria-label="Lihat tahap berikutnya">→</button>
    </figcaption>
  </figure>;
}

function SchedulePreview() {
  const [tomorrow, setTomorrow] = useState(false);
  const day = tomorrow ? 'Besok' : 'Hari ini';
  return <div className="schedule-board" data-reveal>
    <div className="schedule-heading"><span>Kalender produksi</span><small>Simulasi</small></div>
    <div aria-live="polite"><div className="schedule-entry" key={day}>
      <div className="schedule-date"><span>{day}</span><b>16.00</b></div>
      <div><strong>Shooting vlog kampus</strong><small>Pengingat · {day.toLowerCase()}, 15.45 WIB</small></div>
    </div></div>
    <button type="button" className="schedule-change" onClick={() => setTomorrow(!tomorrow)}>{tomorrow ? 'Kembalikan ke hari ini' : 'Geser shooting ke besok'} <span aria-hidden="true">↗</span></button>
  </div>;
}

function App() {
  const [selectedScreen, setSelectedScreen] = useState(0);
  const main = useRef(null);
  const chosen = productScreens[selectedScreen];

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('section-arrived');
        observer.unobserve(target);
      });
    }, { threshold: 0.15 });
    main.current.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function cycleScreen(direction) {
    setSelectedScreen(current => (current + direction + productScreens.length) % productScreens.length);
  }

  return <>
    <a className="skip-link" href="#konten">Lompat ke isi halaman</a>
    <div id="beranda" />
    <Header />
    <main id="konten" tabIndex={-1} ref={main}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker"><span aria-hidden="true">✳</span> Ruang kerja kreator mahasiswa</p>
            <h1 id="hero-title">Dari ide<br />jadi <em>karya.</em></h1>
            <p className="hero-description">Dari referensi yang kamu simpan sampai vlog yang akhirnya tayang. Atur ide, jadwal, dan produksi di sela kuliah.</p>
            <div className="hero-actions">
              <a className="button button-light" href={prototypeUrl}>Coba demo interaktif <span className="button-arrow" aria-hidden="true">↗</span></a>
              <a className="button button-outline" href="#fitur">Jelajahi fitur</a>
            </div>
          </div>
          <HeroPreview />
        </div>
      </section>

      <section className="story wrap" id="tentang" aria-labelledby="story-title">
        <div className="story-copy" data-reveal>
          <h2 id="story-title">Jadwal kuliah berubah.<br /><em>Konten tetap jalan.</em></h2>
          <p>Referensi vlog ada di TikTok, footage di galeri, dan jadwal shooting harus pindah karena tugas kelompok. Dengan MakeKarsa, kamu bisa buka kembali ide yang sama untuk melihat bahan, jadwal terbaru, dan pekerjaan yang tersisa.</p>
        </div>
        <SchedulePreview />
      </section>

      <section className="features" id="fitur" aria-labelledby="feature-title">
        <div className="wrap feature-layout">
          <div className="feature-copy" data-reveal>
            <h2 id="feature-title">Dari ide<br />sampai <em>tayang.</em></h2>
            <div className="feature-list" aria-label="Tahap alur kerja">
              {productScreens.map((screen, index) => <button
                key={screen.image}
                className={'feature-button' + (selectedScreen === index ? ' active' : '')}
                aria-pressed={selectedScreen === index}
                aria-controls="pratinjau-fitur"
                onClick={() => setSelectedScreen(index)}
                type="button"
              >
                <span className={'feature-symbol symbol-' + screen.image} aria-hidden="true"><i /></span>
                <span><strong>{screen.title}</strong><span className="feature-description">{screen.description}</span></span>
                <span className="feature-arrow" aria-hidden="true">↗</span>
              </button>)}
            </div>
          </div>
          <figure className="feature-stage" id="pratinjau-fitur" data-reveal>
            <div className="orbit" aria-hidden="true" />
            <Phone key={chosen.image} file={chosen.image} alt={'Layar prototipe MakeKarsa untuk ' + chosen.title.toLowerCase()} />
            <figcaption className="feature-controls">
              <button type="button" aria-label="Layar sebelumnya" onClick={() => cycleScreen(-1)}>←</button>
              <span role="status">{chosen.title}</span>
              <button type="button" aria-label="Layar berikutnya" onClick={() => cycleScreen(1)}>→</button>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="demo-section" id="demo" aria-labelledby="demo-title">
        <div className="wrap demo-grid">
          <div className="demo-copy" data-reveal>
            <h2 id="demo-title">Bawa satu ide<br /><em>sampai terbit.</em></h2>
            <p>Pakai ide contoh atau idemu sendiri. Coba atur jadwal, centang checklist, dan catat publikasi.</p>
            <p className="demo-note">Jadwal dan publikasi disimulasikan.</p>
            <a className="button button-outline demo-prototype" href={prototypeUrl} target="_blank" rel="noopener noreferrer">
              Buka prototype di Figma <span className="button-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
          <ProductDemo />
        </div>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="faq wrap">
          <h2 id="faq-title" data-reveal>Pertanyaan <em>umum.</em></h2>
          <div data-reveal>{faq.map(([question, answer]) => <details key={question} name="faq"><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="finale wrap" aria-labelledby="finale-title" data-reveal>
        <div>
          <h2 id="finale-title">Mulai dari <em>satu ide.</em></h2>
          <p>Coba alurnya dengan konten yang ingin kamu buat berikutnya.</p>
        </div>
        <a className="button button-light" href={prototypeUrl}>Coba demo MakeKarsa <span className="button-arrow" aria-hidden="true">↗</span></a>
      </section>
    </main>
    <footer className="site-footer">
      <div className="wrap footer-inner"><Logo light /><p>Prototipe produk oleh Tim MakeKarsa B17.</p><a href="#beranda">Kembali ke atas ↑</a></div>
    </footer>
  </>;
}

const taskNames = ['Buat shot list', 'Rekam footage', 'Susun rough cut'];
const stepNames = ['Ide', 'Jadwal', 'Produksi', 'Terbit'];
const schedules = ['Besok, 16.00 WIB', 'Akhir pekan, 10.00 WIB', 'Akhir pekan, 15.00 WIB'];
const examples = [
  { label: 'Vlog kampus', title: 'Vlog sehari di kampus', note: 'Rekam suasana kelas, perpustakaan, dan kantin.' },
  { label: 'Tutorial', title: 'Tutorial bikin poster acara', note: 'Tampilkan langkah dari memilih template sampai ekspor poster.' },
  { label: 'Event kampus', title: 'Recap acara kampus', note: 'Ambil suasana pembukaan, cuplikan kegiatan, dan penutupan.' },
];
const defaultForm = { title: examples[0].title, note: '', reference: '', schedule: schedules[0], customSchedule: '', reminder: true, tasks: [], customTasks: [], channel: 'TikTok' };
const draftKey = 'makekarsa-demo-v1';
const scheduleFormatter = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC' });

function readDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey));
    if (Number.isInteger(draft?.step) && draft.step >= 0 && draft.step <= 4 && draft.form &&
      Array.isArray(draft.form.tasks) && Array.isArray(draft.form.customTasks)) {
      return { step: draft.step, form: { ...defaultForm, ...draft.form } };
    }
  } catch {
    // Storage can be unavailable when browser privacy settings are enabled.
  }
  return { step: 0, form: defaultForm };
}

function ProductDemo() {
  const [draft, setDraft] = useState(readDraft);
  const { step, form } = draft;
  const [newTask, setNewTask] = useState('');
  const [taskError, setTaskError] = useState('');
  const heading = useRef(null);
  const ideaTitle = useRef(null);
  const taskInput = useRef(null);
  const firstRender = useRef(true);
  function setStep(value) {
    setTaskError('');
    setDraft(previous => ({ ...previous, step: value }));
  }
  const update = (name, value) => setDraft(previous => ({ ...previous, form: { ...previous.form, [name]: value } }));
  const productionTasks = [...taskNames, ...form.customTasks];
  const complete = productionTasks.every(task => form.tasks.includes(task));
  const customDate = new Date(form.customSchedule + 'Z');
  const scheduleLabel = form.schedule === 'custom' && Number.isFinite(customDate.getTime())
    ? scheduleFormatter.format(customDate) + ' WIB'
    : form.schedule;

  useEffect(() => {
    try {
      if (draft.step === 0 && draft.form === defaultForm) localStorage.removeItem(draftKey);
      else localStorage.setItem(draftKey, JSON.stringify(draft));
    } catch {
      // The demo remains usable with in-memory state.
    }
  }, [draft]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  function submit(event) {
    event.preventDefault();
    if (step === 0 && !form.title.trim()) {
      const input = event.currentTarget.elements.title;
      input.setCustomValidity('Masukkan judul konten.');
      input.reportValidity();
      return;
    }
    if (step === 0 && form.reference.trim() && !/^https?:\/\//i.test(form.reference.trim())) {
      const input = event.currentTarget.elements.reference;
      input.setCustomValidity('Gunakan tautan yang diawali dengan https:// atau http://.');
      input.reportValidity();
      return;
    }
    if (step === 2 && !complete) return;
    setStep(step + 1);
  }

  function toggleTask(task, checked) {
    setDraft(previous => ({
      ...previous,
      form: { ...previous.form, tasks: checked ? [...previous.form.tasks, task] : previous.form.tasks.filter(existing => existing !== task) },
    }));
  }

  function addTask() {
    const title = newTask.trim();
    if (!title) return;
    if (productionTasks.some(task => task.toLowerCase() === title.toLowerCase())) {
      setTaskError('Langkah ini sudah ada di checklist.');
      taskInput.current.focus();
      return;
    }
    update('customTasks', [...form.customTasks, title]);
    setNewTask('');
    setTaskError('');
    taskInput.current.focus();
  }

  function removeTask(task) {
    setTaskError('');
    setDraft(previous => ({
      ...previous,
      form: {
        ...previous.form,
        customTasks: previous.form.customTasks.filter(name => name !== task),
        tasks: previous.form.tasks.filter(name => name !== task),
      },
    }));
    taskInput.current?.focus();
  }

  function fillExample(example) {
    ideaTitle.current.setCustomValidity('');
    setDraft(previous => ({ ...previous, form: { ...previous.form, title: example.title, note: example.note } }));
  }

  function restart() {
    setNewTask('');
    setTaskError('');
    setDraft({ step: 0, form: defaultForm });
    if (ideaTitle.current) {
      ideaTitle.current.setCustomValidity('');
      ideaTitle.current.focus();
    }
  }

  return <div className="demo-panel" data-reveal>
    <div className="demo-panel-top"><Logo />
      {step < 4 && form !== defaultForm && <button className="demo-reset" type="button" onClick={restart}>Hapus progres</button>}
    </div>
    <ol className="stepper" aria-label="Tahapan demo">
      {stepNames.map((name, index) => <li key={name} aria-current={step === index ? 'step' : undefined} className={step >= index ? 'reached' : ''}>
        {index < step ? <button type="button" onClick={() => setStep(index)}>{name}</button> : <span>{name}</span>}
      </li>)}
    </ol>
    {step === 4 ? <div className="demo-body success">
      <span className="success-icon" aria-hidden="true">✓</span>
      <h3 ref={heading} tabIndex={-1}>Demo selesai!</h3>
      <p><strong>{form.title.trim()}</strong> ditandai terbit di <strong>{form.channel}</strong>.</p>
      <dl className="completion-details">
        <div><dt>Jadwal produksi</dt><dd>{scheduleLabel}</dd></div>
        <div><dt>Pengingat</dt><dd>{form.reminder ? 'Aktif (simulasi)' : 'Nonaktif'}</dd></div>
        <div><dt>Checklist</dt><dd>{form.tasks.length} langkah selesai</dd></div>
        {form.note.trim() && <div><dt>Catatan ide</dt><dd>{form.note.trim()}</dd></div>}
        {form.reference.trim() && <div><dt>Referensi</dt><dd>{form.reference.trim()}</dd></div>}
      </dl>
      <button className="button button-outline" type="button" onClick={restart}>Ulangi demo</button>
    </div> : <form key={step} className="demo-body" onSubmit={submit}>
      {step === 0 && <>
        <h3 ref={heading} tabIndex={-1}>Tambah ide konten</h3>
        <fieldset className="idea-examples">
          <legend>Isi dengan contoh ide</legend>
          {examples.map(example => <button key={example.label} type="button" onClick={() => fillExample(example)}>{example.label}</button>)}
        </fieldset>
        <label htmlFor="idea-title">Judul konten</label>
        <input id="idea-title" name="title" ref={ideaTitle} required maxLength={70} value={form.title} onChange={event => {
          event.target.setCustomValidity('');
          update('title', event.target.value);
        }} />
        <label htmlFor="idea-note">Catatan <small>(opsional)</small></label>
        <textarea id="idea-note" rows={2} maxLength={160} placeholder="Contoh: rekam suasana kelas dan tempat makan favorit."
          value={form.note} onChange={event => update('note', event.target.value)} />
        <label htmlFor="idea-reference">Tautan referensi <small>(opsional)</small></label>
        <input id="idea-reference" name="reference" type="url" maxLength={500} placeholder="https://"
          value={form.reference} onChange={event => {
            event.target.setCustomValidity('');
            update('reference', event.target.value);
          }} />
      </>}
      {step === 1 && <>
        <h3 ref={heading} tabIndex={-1}>Kapan mau produksi?</h3>
        <p className="demo-summary">{form.title.trim()}</p>
        <label htmlFor="schedule">Waktu produksi</label>
        <select id="schedule" value={form.schedule} onChange={event => update('schedule', event.target.value)}>
          {schedules.map(schedule => <option key={schedule}>{schedule}</option>)}
          <option value="custom">Pilih tanggal dan jam sendiri</option>
        </select>
        {form.schedule === 'custom' && <>
          <label htmlFor="custom-schedule">Tanggal dan jam (WIB)</label>
          <input type="datetime-local" id="custom-schedule" required value={form.customSchedule} onChange={event => update('customSchedule', event.target.value)} />
        </>}
        <label className="choice"><input type="checkbox" checked={form.reminder} onChange={event => update('reminder', event.target.checked)} /> Simulasikan pengingat</label>
      </>}
      {step === 2 && <>
        <h3 ref={heading} tabIndex={-1}>Checklist produksi</h3>
        <p className="demo-summary"><strong>{form.title.trim()}</strong><span>{scheduleLabel}{form.reminder ? ' · Pengingat aktif' : ''}</span></p>
        <fieldset>
          <legend className="visually-hidden">Langkah produksi</legend>
          {productionTasks.map(task => <div className="task-row" key={task}>
            <label className="choice">
              <input type="checkbox" checked={form.tasks.includes(task)} onChange={event => toggleTask(task, event.target.checked)} /> {task}
            </label>
            {form.customTasks.includes(task) && <button className="task-remove" type="button" aria-label={'Hapus langkah ' + task} onClick={() => removeTask(task)}>×</button>}
          </div>)}
        </fieldset>
        <label htmlFor="new-task">Tambah langkah</label>
        <div className="task-entry">
          <input id="new-task" ref={taskInput} value={newTask} maxLength={70} placeholder="Contoh: buat subtitle" aria-invalid={taskError ? true : undefined} aria-describedby={taskError ? 'task-error' : undefined} onChange={event => {
            setTaskError('');
            setNewTask(event.target.value);
          }} onKeyDown={event => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
              event.preventDefault();
              addTask();
            }
          }} />
          <button className="button button-outline" type="button" disabled={!newTask.trim()} onClick={addTask}>Tambah</button>
        </div>
        {taskError && <p className="task-error" id="task-error" role="status">{taskError}</p>}
        <div className="task-progress"><progress value={form.tasks.length} max={productionTasks.length} aria-label="Progres produksi" /><span aria-live="polite">{form.tasks.length}/{productionTasks.length} selesai</span></div>
      </>}
      {step === 3 && <>
        <h3 ref={heading} tabIndex={-1}>Catat konten terbit</h3>
        <p className="demo-summary"><strong>{form.title.trim()}</strong><span>Checklist produksi selesai.</span></p>
        <label htmlFor="channel">Platform publikasi</label>
        <select id="channel" value={form.channel} onChange={event => update('channel', event.target.value)}>
          {['TikTok', 'Instagram', 'YouTube', 'Platform lain'].map(channel => <option key={channel}>{channel}</option>)}
        </select>
      </>}
      <div className="demo-actions">
        <button className="button button-dark" type="submit" disabled={step === 2 && !complete}>{['Simpan ide', 'Simpan jadwal', 'Lanjut ke publikasi', 'Tandai terbit'][step]}</button>
        {step > 0 && <button className="button button-quiet" type="button" onClick={() => setStep(step - 1)}>Kembali</button>}
      </div>
    </form>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
