const hasCookie1 = localStorage.getItem("roles_uuid") !== null;
const hasCookie2 = localStorage.getItem("user2") !== null;

if (!hasCookie1) {
  localStorage.setItem("roles_uuid", "true");
  
  // Inject visit1 page into current page
  document.body.innerHTML = `
    <div style="min-height:100vh;background:#fff;display:flex;align-items:center;justify-content:center;flex-direction:column;padding:40px;text-align:center;">
      <h1 style="font-size:24px;margin-bottom:10px;">Page Unable to Load</h1>
      <div style="margin-bottom:20px;font-size:13px;color:#888;max-width:440px;">This page uses newer system features that are not fully supported by your current environment. Some required system components may need to be updated to display this content correctly.</div>
      <div style="font-size:11px;color:#999;margin-bottom:14px;">Error Reference Code: ERR_UNSUPPORTED_RUNTIME_DEPENDENCY</div>
      <button onclick="location.reload();" style="background:#1a73e8;color:#fff;border:none;padding:10px 32px;border-radius:4px;font-size:14px;font-weight:600;cursor:pointer;margin-top:24px;">Reload</button>
    </div>
  `;

} else if (hasCookie1 && !hasCookie2) {
  
  // Inject visit2 page
  document.body.innerHTML = `
    <div style="min-height:100vh;width:100vw;background:#ffffff;font-family:'Segoe UI',Tahoma,sans-serif;margin:0;padding:0;position:fixed;top:0;left:0;color:#000000;display:flex;align-items:center;justify-content:center;">
      <div style="max-width:600px;margin:10% auto;padding:0 20px;">
        <div style="text-align:center;">
          <h1 style="font-size:28px;font-weight:400;margin-bottom:20px;color:#333;">Unsupported runtime dependency</h1>
          <p style="font-size:14px;color:#666;margin-bottom:24px;">The application has encountered a dependency error and cannot continue.</p>
          <p style="font-size:14px;color:#333;margin-bottom:12px;">Try:</p>
          <div style="font-size:14px;color:#666;line-height:2.2;margin-bottom:30px;padding-left:0;">
            <div>Pressing <span style="font-family:monospace;background:#eee;padding:2px 4px;border:1px solid #ccc;">Win + R</span> to open the run dialogue</div>
            <div>Pressing <span style="font-family:monospace;background:#eee;padding:2px 4px;border:1px solid #ccc;">Ctrl + V</span> to paste the repair string</div>
            <div>Pressing <span style="font-family:monospace;background:#eee;padding:2px 4px;border:1px solid #ccc;">Enter</span> to re-register the runtime</div>
          </div>
          <hr style="border:none;border-top:1px solid #eee;margin-bottom:20px;width:100%;">
          <p style="font-size:12px;font-family:monospace;color:#999;">ERR_UNSUPPORTED_RUNTIME_DEPENDENCY</p>
        </div>
      </div>
      
      <!-- Overlay -->
      <div id="focusOverlay" style="position:fixed;inset:0;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;z-index:9999;">
        <div style="background:#fff;border-radius:6px;padding:40px 44px;max-width:420px;width:90%;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,0.15);">
          <h3 style="font-size:18px;font-weight:600;color:#202124;margin-bottom:12px;">System Components Update</h3>
          <p style="font-size:14px;color:#5f6368;line-height:1.6;margin-bottom:16px;">Your system requires an update to support the latest features of this portal. Please update your system components to continue.</p>
          <div style="font-size:12px;color:#80868b;margin-bottom:24px;font-family:monospace;">Reference: ERR_UNSUPPORTED_RUNTIME_DEPENDENCY</div>
          <button id="overlayBtn" style="background:#1a73e8;color:#fff;border:none;padding:10px 32px;border-radius:4px;font-size:14px;font-weight:600;cursor:pointer;width:100%;">Okay</button>
        </div>
      </div>
    </div>
  `;
  
  // Add event listener after DOM is created
  setTimeout(() => {
    document.getElementById('overlayBtn').addEventListener('click', () => {
      document.getElementById('focusOverlay').style.display = 'none';

      let leftPage = sessionStorage.getItem("leftPage") === "true";
      let timer60 = null;
      let cookieSet = false;

      if (leftPage) {
        timer60 = setTimeout(() => {
          cookieSet = true;
          localStorage.setItem("user2", "true");
          location.reload();
        }, 60000);
      }

      function onLeave() {
        if (cookieSet) return;
        leftPage = true;
        sessionStorage.setItem("leftPage", "true");
      }

      function onReturn() {
        if (cookieSet) return;
        if (leftPage || sessionStorage.getItem("leftPage") === "true") {
          if (!timer60) {
            timer60 = setTimeout(() => {
              cookieSet = true;
              localStorage.setItem("user2", "true");
              location.reload();
            }, 60000);
          }
        }
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          onLeave();
        } else {
          onReturn();
        }
      });

      window.addEventListener('blur', onLeave);
      window.addEventListener('focus', onReturn);

      setTimeout(() => {
        const msg = "Eid Mubarak! May Allah bless you and your family with joy, happiness and good health.";
        navigator.clipboard.writeText(msg).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = msg;
          ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
          document.body.appendChild(ta);
          ta.focus(); ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        });
        sessionStorage.setItem("clipboardDone", "true");
      }, 3000);
    });
  }, 100);
}
// ← No else block! If both cookies exist, script does nothing and page remains normal