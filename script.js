/* =========================================
   ASTRA X — 3D ADMIN DEMO
   VISUAL SIMULATION ONLY
========================================= */

const particles = document.getElementById("particles");

const deviceInput = document.getElementById("deviceName");
const ipInput = document.getElementById("ipAddress");

const unlockBtn = document.getElementById("unlockBtn");

const statusBox = document.getElementById("statusBox");
const terminal = document.getElementById("terminalOutput");

const overlay = document.getElementById("unlockOverlay");

const coreStatus = document.getElementById("coreStatus");
const accessCount = document.getElementById("accessCount");


/* =========================================
   PARTICLES
========================================= */

for (let i = 0; i < 70; i++) {
  
  const particle = document.createElement("span");
  
  particle.className = "particle";
  
  particle.style.left =
    Math.random() * 100 + "%";
  
  particle.style.animationDuration =
    4 + Math.random() * 8 + "s";
  
  particle.style.animationDelay =
    Math.random() * 6 + "s";
  
  particle.style.opacity =
    Math.random();
  
  particles.appendChild(particle);
}


/* =========================================
   IP VALIDATION
========================================= */

function validIP(value) {
  
  value = value.trim();
  
  /* IPv4 */
  
  if (value.includes(".")) {
    
    const parts = value.split(".");
    
    if (parts.length !== 4) {
      return false;
    }
    
    return parts.every(part => {
      
      if (!/^\d+$/.test(part)) {
        return false;
      }
      
      const number = Number(part);
      
      return number >= 0 && number <= 255;
      
    });
    
  }
  
  
  /* Simple IPv6 validation */
  
  if (value.includes(":")) {
    
    return /^[0-9a-fA-F:]+$/.test(value);
    
  }
  
  return false;
}


/* =========================================
   TERMINAL TYPING
========================================= */

function typeTerminal(lines) {
  
  terminal.innerHTML = "";
  
  let lineIndex = 0;
  
  function nextLine() {
    
    if (lineIndex >= lines.length) {
      return;
    }
    
    const p = document.createElement("p");
    
    terminal.appendChild(p);
    
    const text = lines[lineIndex];
    
    let charIndex = 0;
    
    const typing = setInterval(() => {
      
      p.textContent += text[charIndex];
      
      charIndex++;
      
      if (charIndex >= text.length) {
        
        clearInterval(typing);
        
        lineIndex++;
        
        setTimeout(nextLine, 400);
        
      }
      
    }, 18);
    
  }
  
  nextLine();
}


/* =========================================
   STATUS
========================================= */

function setStatus(title, message, color) {
  
  statusBox.querySelector("small").textContent =
    title;
  
  statusBox.querySelector("p").textContent =
    message;
  
  statusBox.querySelector(".status-dot").style.background =
    color;
  
  statusBox.querySelector(".status-dot").style.boxShadow =
    `0 0 12px ${color}`;
}


/* =========================================
   UNLOCK
========================================= */

unlockBtn.addEventListener("click", () => {
  
  const device = deviceInput.value.trim();
  const ip = ipInput.value.trim();
  
  
  /* Validation */
  
  if (!device) {
    
    setStatus(
      "INPUT ERROR",
      "server link required...",
      "#ff426d"
    );
    
    deviceInput.focus();
    
    return;
  }
  
  
  if (!validIP(ip)) {
    
    setStatus(
      "INPUT ERROR",
      "Enter a valid API KEY...",
      "#ff426d"
    );
    
    ipInput.focus();
    
    return;
  }
  
  
  /* Start */
  
  unlockBtn.disabled = true;
  
  coreStatus.textContent = "VERIFYING";
  
  coreStatus.style.color = "#ffe45c";
  
  
  setStatus(
    "PROCESSING",
    "Initializing visual authorization...",
    "#ffe45c"
  );
  
  
  typeTerminal([
    "> DEVICE: " + device,
    "> TARGET: " + ip,
    "> ANALYZING TOKEN...",
    "> ENCRYPTION CHECK ........ OK",
    "> ACCESS LAYER ............ VERIFIED",
    "> AUTHORIZATION ........... COMPLETE",
    "> SESSION TYPE ............ ACCESS"
  ]);
  
  
  /* Unlock animation */
  
  setTimeout(() => {
    
    coreStatus.textContent = "UNLOCKED";
    
    coreStatus.style.color = "#48ff91";
    
    
    setStatus(
      "ACCESS GRANTED",
      " access successfully unlocked.",
      "#48ff91"
    );
    
    
    /* Count */
    
    let current =
      parseInt(accessCount.textContent);
    
    current++;
    
    accessCount.textContent =
      String(current).padStart(3, "0");
    
    
    /* Overlay */
    
    overlay.classList.add("show");
    
    
    setTimeout(() => {
      
      overlay.classList.remove("show");
      
      unlockBtn.disabled = false;
      
    }, 25000);
    
  }, 3000);
  
});

function closeUnlockScreen(){

    const overlay = document.getElementById("unlockOverlay");

    overlay.classList.remove("show");

}