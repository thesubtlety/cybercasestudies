// A stable selection for the week, even offline. Only a reader's click
// changes the selection while the page is open.
const picks=[...document.querySelectorAll('.concept-set')];
if(picks.length>1){
 const button=document.querySelector('.more-concepts');
 const week=Math.floor((Date.now()-Date.UTC(2026,11,21))/604800000);
 let selection=(week%picks.length+picks.length)%picks.length;
 function showPicks(){
  picks.forEach((group,i)=>group.hidden=i!==selection);
 }
 showPicks();
 button.hidden=false;
 button.addEventListener('click',()=>{
  selection=(selection+1)%picks.length;
  showPicks();
  const heading=document.getElementById('concept-heading');
  if(heading.getBoundingClientRect().top<0)heading.scrollIntoView({block:'start'});
  picks[selection].querySelector('a').focus({preventScroll:true});
 });
}

// A topic link shows exactly its curated examples. Typing also finds passages
// and lets readers combine a decision with an organization, a year or a name.
function createSearch(search,result,topics){
 const normalize=value=>value.normalize('NFKD').toLowerCase()
  .replace(/\bm(?:\s*&\s*|\s+and\s+)a\b/g,'mergers and acquisitions')
  .replace(/\be-mail\b/g,'email')
  .replace(/\p{M}/gu,'').replace(/(\d),(?=\d)/g,'$1').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const decisions=Object.entries(topics).map(([id,topic])=>({
  ...topic,id,phrases:[topic.label,...topic.terms].map(normalize)
 }));
 const fields=(node,selector)=>[...node.querySelectorAll(selector)].map(el=>normalize(el.textContent));
 const cards=[...document.querySelectorAll('#shelf-all .caserow')].map(link=>{
  const id=link.dataset.case || link.hash.slice(6);
  const content=link.dataset.passages ? JSON.parse(link.dataset.passages).map(normalize)
     : fields(document.getElementById('read-'+id),'.reading p,.case-timeline,.case-decisions summary,.case-decisions p,.case-decisions dl,.sourcebox li>a');
  const names=fields(link,'.org,h3');
  if(link.dataset.aliases)names.push(...link.dataset.aliases.split('|').map(normalize));
  const passages=[...names,...fields(link,'.summary,.attrs>span,.taclabel'),
                  ...content];
  const related=decisions.filter(topic=>topic.cases.includes(id)).flatMap(topic=>topic.phrases);
  // Keep phrases inside a single field. Word boundaries keep “red” out of “restored”.
  const text=' '+passages.join(' | ')+' ';
  const words=new Set([...passages,...related].join(' ').split(' '));
  return {row:link.closest('li'),id,names,text,words};
 });
 let lastOrder=cards;
 return function filter(topicId){
  const currentTopic=decisions.find(topic=>topic.id===topicId);
  if(topicId)search.value=currentTopic?.label||'';
  const q=normalize(search.value);
  const priority=currentTopic||decisions.find(topic=>topic.phrases.includes(q));
  const terms=q.split(' ');
  const last=terms.pop();
  function rank(card){
   if(!q)return 0;
   if(priority){
    const index=priority.cases.indexOf(card.id);
    if(index>=0)return index;
    if(currentTopic)return Infinity;
   }
   if(card.names.includes(q))return cards.length;
   if(card.text.includes(' '+q+' '))return cards.length+1;
   if(priority || !terms.every(word=>card.words.has(word)))return Infinity;
   if(card.words.has(last))return cards.length+2;
   if(last.length>=4 && [...card.words].some(word=>word.startsWith(last)))return cards.length+3;
   return Infinity;
  }
  const ranks=new Map(cards.map(card=>[card,rank(card)]));
  const ordered=[...cards].sort((a,b)=>ranks.get(a)-ranks.get(b));
  if(ordered.some((card,i)=>card!==lastOrder[i])){
   for(const card of ordered)card.row.parentElement.append(card.row);
   lastOrder=ordered;
  }
  let count=0;
  for(const card of cards){
   card.row.hidden=ranks.get(card)===Infinity;
   if(!card.row.hidden)count++;
  }
  result.hidden=!q;
  const heading=priority ? priority.label+' · ' : '';
  result.textContent=count?heading+count+' matching '+(count===1?'case':'cases'):
   'No cases found. Try patch, retest or containment.';
 }
}

const sourceQuery = document.querySelector('.source-tools input');
if (sourceQuery) {
  const status = document.querySelector('.source-result');
  const groups = [...document.querySelectorAll('.refgroup')].map(group => {
    const button = document.querySelector('[data-jump="' + group.dataset.group + '"]');
    const rows = [...group.querySelectorAll('li')].map(el => {
      const text = [...el.children].map(c => c.textContent).join(' ').toLowerCase();
      return {el, text};
    });
    button.addEventListener('click', () => {
      group.open = true;
      group.querySelector('summary').focus();
      group.scrollIntoView();
    });
    return {group, button, rows};
  });
  function filterSources() {
    const query = sourceQuery.value.trim().toLowerCase();
    const words = query.split(/\s+/);
    const counts = groups.map(({group, button, rows}) => {
      let count = 0;
      for (const {el, text} of rows) {
        el.hidden = !words.every(word => text.includes(word));
        if (!el.hidden) count++;
      }
      group.hidden = button.disabled = !count;
      if (query && count) group.open = true;
      return count;
    });
    status.hidden = !query;
    const cases = counts.pop();
    const works = counts.reduce((total, n) => total + n, 0);
    status.textContent = works || cases ?
      works + (works === 1 ? ' publication' : ' publications') + ' · ' +
      cases + (cases === 1 ? ' case' : ' cases') : 'No matches. Try an organization or a year.';
  }
  sourceQuery.addEventListener('input', filterSources);
  window.addEventListener('pageshow', filterSources);
}
// Static links work without this script. Enhance search, old bookmarks and reading position.
document.documentElement.classList.add('js');
const root = document.documentElement.dataset.root;
const here = new URL(location.href);
const data = JSON.parse(document.getElementById('page-data')?.textContent || '{}');
const pathKey = 'casebook.lastStep';

if (document.getElementById('home')) {
  function oldBookmark() {
    const key = location.hash.slice(1);
    if (!key || key === 'main') return;
    const route = key.startsWith('appendix/') ? 'appendix' : key;
    if (Object.hasOwn(data.routes, route)) location.replace(root + data.routes[route]);
  }
  oldBookmark();
  window.addEventListener('hashchange', oldBookmark);
}

const picker = document.querySelector('.picker');
picker?.addEventListener('change', () => location.assign(picker.value));
if (data.topics) {
  const search = document.querySelector('.search input');
  const filter = createSearch(search, document.querySelector('.result'), data.topics);
  function restoreSearch() {
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') || '';
    filter(params.get('topic'));
  }
  restoreSearch();
  window.addEventListener('pageshow', restoreSearch);
  search.addEventListener('input', () => {
    const url = new URL(location.href);
    url.searchParams.delete('topic');
    if (search.value) url.searchParams.set('q', search.value);
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
    filter();
  });
}

function remember(step) {
  try {
    if (step) localStorage.setItem(pathKey, step);
    else localStorage.removeItem(pathKey);
  } catch {} // Private browsing may disable storage.
}
const resume = document.querySelector('.resume');
if (resume) {
  function showResume() {
    let step;
    try { step = localStorage.getItem(pathKey); } catch {}
    resume.hidden = !Object.hasOwn(data.resume, step);
    if (!resume.hidden) {
      const link = resume.querySelector('a');
      link.href = root + data.routes[step];
      link.textContent = 'Continue reading · ' + data.resume[step];
    }
  }
  resume.querySelector('button').addEventListener('click', () => {
    remember(null);
    showResume();
  });
  showResume();
  window.addEventListener('pageshow', showResume);
}
const step = document.querySelector('.step');
if (step) {
  window.addEventListener('pageshow', () => remember(step.dataset.route));
  const pause = document.querySelector('[data-next]');
  pause?.addEventListener('click', () => remember(pause.dataset.next));
}
if (document.querySelector('.sourcebox')) {
  const story = document.createElement('a');
  story.className = 'full-story';
  story.href = '#main';
  story.textContent = '↑ Read the full story · ' + document.querySelector('article h1').textContent;
  function revealDetail() {
    story.remove();
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.sourcebox, .case-decisions details, .case-timeline')) {
      if (target.closest('.case-decisions, .case-timeline')) target.append(story);
      target.open = true;
      target.scrollIntoView();
    }
  }
  revealDetail();
  window.addEventListener('hashchange', revealDetail);
}

// A direct visit has a useful default return link. Preserve the reader's actual
// selection when they arrived from a comparison, search, or guided case.
const base = new URL(root, here);
if (document.referrer.startsWith(base.href)) {
  const from = document.referrer;
  const back = document.querySelector('.return');
  const path = document.querySelector('.path');
  if (path) {
    const entry = [...path.querySelectorAll('li a')].find(a => a.href === from);
    if (entry) {
      entry.closest('details').open = true;
      entry.scrollIntoView({block: 'nearest'});
    }
  }
  if (back && !step && !path) {
    const previous = new URL(from);
    const section = previous.pathname.slice(base.pathname.length).split('/')[0];
    if (section === 'decisions' || section === 'cases' && previous.pathname === base.pathname + 'cases/') {
      back.href = from;
      const decision = [...document.querySelectorAll('.compare-links a')].find(a => a.href === from);
      back.textContent = section === 'decisions' ? '← ' + (decision?.textContent.replace(/ →$/, '') || 'Decisions') :
        previous.search ? '← Search results' : '← Cases';
    } else if (document.getElementById('appendix') && ['cases','paths'].includes(section)) {
      back.href = from;
      back.textContent = section === 'paths' ? '← Return to reading path' : '← Return to case';
    }
  }
}
