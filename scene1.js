let currentStep = 1;

const stepPanels = document.querySelectorAll('.step-panel');
const stepItems = document.querySelectorAll('.step-item');

function goToStep(step) {
  currentStep = step;

  stepPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.id === `step${step}`);
  });

  stepItems.forEach((item) => {
    const itemStep = parseInt(item.dataset.step, 10);
    item.classList.remove('active', 'done');
    if (itemStep === step) item.classList.add('active');
    else if (itemStep < step) item.classList.add('done');
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-next]').forEach((btn) => {
  btn.addEventListener('click', () => {
    goToStep(parseInt(btn.dataset.next, 10));
  });
});

document.querySelectorAll('[data-prev]').forEach((btn) => {
  btn.addEventListener('click', () => {
    goToStep(parseInt(btn.dataset.prev, 10));
  });
});

stepItems.forEach((item) => {
  item.addEventListener('click', () => {
    const step = parseInt(item.dataset.step, 10);
    if (step <= currentStep || item.classList.contains('done')) {
      goToStep(step);
    }
  });
});

// Step 2: Upload simulation
const uploadZone = document.getElementById('uploadZone');
const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const uploadProgress = document.getElementById('uploadProgress');
const progressFill = document.getElementById('progressFill');
const uploadStatus = document.getElementById('uploadStatus');
const step2Next = document.getElementById('step2Next');

function simulateUpload() {
  uploadZone.classList.add('hidden');
  uploadProgress.classList.remove('hidden');

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 25 + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      progressFill.style.width = '100%';
      uploadStatus.textContent = '上传完成';
      uploadStatus.classList.add('done');
      step2Next.classList.remove('hidden');
    } else {
      progressFill.style.width = progress + '%';
    }
  }, 300);
}

uploadBtn.addEventListener('click', () => fileInput.click());
uploadZone.addEventListener('click', (e) => {
  if (e.target === uploadZone || e.target.closest('.upload-icon') || e.target.closest('.upload-title')) {
    fileInput.click();
  }
});
fileInput.addEventListener('change', simulateUpload);

// Step 5: White box shortcut
document.getElementById('whiteboxBtn')?.addEventListener('click', () => goToStep(6));

// Step 7: Finalize actions
const genBtn = document.getElementById('genProspectusBtn');
const syncBtn = document.getElementById('syncBtn');
const finalizeResult = document.getElementById('finalizeResult');

function showFinalizeResult() {
  finalizeResult.classList.remove('hidden');
  genBtn.disabled = true;
  syncBtn.disabled = true;
  genBtn.style.opacity = '0.6';
  syncBtn.style.opacity = '0.6';
}

genBtn.addEventListener('click', () => {
  genBtn.innerHTML = '<span class="btn-loading">生成中...</span>';
  setTimeout(() => {
    genBtn.innerHTML = '✓ 说明书已生成';
    if (syncBtn.disabled || syncBtn.textContent.includes('已同步')) {
      showFinalizeResult();
    }
  }, 1200);
});

syncBtn.addEventListener('click', () => {
  syncBtn.innerHTML = '<span class="btn-loading">同步中...</span>';
  setTimeout(() => {
    syncBtn.innerHTML = '✓ 已同步基构通';
    if (genBtn.textContent.includes('已生成')) {
      showFinalizeResult();
    }
  }, 1500);
});
