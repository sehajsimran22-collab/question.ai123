
const chatbox = document.getElementById('chatbox');
const sendBtn = document.getElementById('sendBtn');
const questionInput = document.getElementById('question');
const status = document.getElementById('status');

function addMessage(text, who){
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  d.textContent = text;
  chatbox.appendChild(d);
  chatbox.scrollTop = chatbox.scrollHeight;
}

async function sendQuestion(){
  const q = questionInput.value.trim();
  if(!q) return;
  addMessage(q, 'user');
  questionInput.value = '';
  status.textContent = 'Contacting AI…';
  const aiBubble = document.createElement('div');
  aiBubble.className = 'msg ai';
  aiBubble.textContent = 'Thinking...';
  chatbox.appendChild(aiBubble);
  chatbox.scrollTop = chatbox.scrollHeight;

  try{
    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({question: q})
    });
    if(!res.ok){
      const text = await res.text();
      aiBubble.textContent = 'Server error: ' + res.status + '\n' + text;
      status.textContent = '';
      return;
    }
    const data = await res.json();
    aiBubble.textContent = data.answer || 'No answer returned';
    status.textContent = '';
  }catch(err){
    aiBubble.textContent = 'Network error: ' + err;
    status.textContent = '';
  }
}

sendBtn.addEventListener('click', sendQuestion);
questionInput.addEventListener('keydown', (e)=>{ if(e.key==='Enter') sendQuestion(); });
