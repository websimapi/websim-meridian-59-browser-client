// Meridian 59 Browser Client Initializer
console.log("Meridian 59 Browser Client Initialized");

// --- DOM Elements ---
const fileInput = document.getElementById('fileInput');
const loadButton = document.getElementById('loadButton');
const fileListUl = document.querySelector('#fileList ul');
const loadingStatus = document.getElementById('loadingStatus');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// --- State ---
let selectedFiles = [];

// --- Functions ---

function displayFileInfo() {
  fileListUl.innerHTML = ''; // Clear previous list
  if (selectedFiles.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No files selected.';
    fileListUl.appendChild(li);
  } else {
    selectedFiles.forEach(file => {
      const li = document.createElement('li');
      li.textContent = `${file.name} (${file.type || 'N/A'}, ${file.size} bytes)`;
      fileListUl.appendChild(li);
    });
  }
}

function handleFileSelection(event) {
  selectedFiles = Array.from(event.target.files); // Store the File objects
  console.log("Files selected:", selectedFiles);
  displayFileInfo();
  if (selectedFiles.length > 0) {
      loadingStatus.textContent = `Status: ${selectedFiles.length} file(s) selected. Click 'Load' to process.`;
  } else {
       loadingStatus.textContent = `Status: Waiting for file selection...`;
  }
}

function loadAndProcessFiles() {
  if (selectedFiles.length === 0) {
    loadingStatus.textContent = "Status: No files selected to load.";
    return;
  }

  loadingStatus.textContent = "Status: Starting to 'load' files (reading basic info)...";
  console.log("Attempting to load files:");

  // **IMPORTANT NOTE:** Actually *parsing* Meridian 59's proprietary file
  // formats (.roo, .bof, .rsp, etc.) is extremely complex and requires
  // detailed knowledge of their structure, often obtained through reverse
  // engineering or specific documentation (which isn't readily available).
  // This example will only read file metadata, not the content structure.
  // Real parsing would require dedicated libraries or significant custom code.

  selectedFiles.forEach((file, index) => {
    console.log(`Processing ${file.name}...`);

    // Example: Using FileReader to potentially read file content later (optional)
    // const reader = new FileReader();
    // reader.onload = (e) => {
    //   console.log(`Content preview (first 100 bytes) for ${file.name}:`, e.target.result.slice(0, 100));
    //   // *** PARSING LOGIC WOULD GO HERE ***
    //   // This is where you'd need code to understand the structure of .roo, .bof etc.
    // };
    // reader.onerror = (e) => {
    //   console.error(`Error reading file ${file.name}:`, e);
    // };
    // reader.readAsArrayBuffer(file); // Read as ArrayBuffer for binary data

    // For now, just log that we acknowledge the file
     console.log(`Acknowledged file: ${file.name}`);


    if (index === selectedFiles.length - 1) {
       loadingStatus.textContent = `Status: Finished 'loading' ${selectedFiles.length} files. Parsing logic needed for actual use.`;
       console.log("File 'loading' process complete. Next step would be parsing.");
    }
  });

  // Placeholder: Maybe trigger some visual update on canvas after "loading"
  drawPlaceholder();
}

function drawPlaceholder() {
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear previous drawings
    ctx.fillStyle = '#DDDDDD'; // Light grey background
    ctx.fillRect(0,0, canvas.width, canvas.height);
    ctx.fillStyle = 'black';
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    if (selectedFiles.length > 0) {
         ctx.fillText(`Files selected. Ready for parsing logic.`, canvas.width / 2, canvas.height / 2);
         ctx.fillText(`(Displaying ${selectedFiles.map(f => f.name).join(', ')})`, canvas.width / 2, canvas.height / 2 + 20);
    } else {
         ctx.fillText('Game Area - Select Meridian 59 files to load.', canvas.width / 2, canvas.height / 2);
    }

  } else {
    console.error("Canvas context not available.");
  }
}

// --- Event Listeners ---
fileInput.addEventListener('change', handleFileSelection);
loadButton.addEventListener('click', loadAndProcessFiles);

// --- Initial Setup ---
drawPlaceholder(); // Draw initial state
displayFileInfo(); // Show "No files selected" initially