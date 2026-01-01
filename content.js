chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'filterJobs') {
    filterJobs(message.charLimit);
  }
});

function filterJobs(charLimit) {
  // First, reset all sections to be visible
  const allSections = document.querySelectorAll('article.job-tile');
  allSections.forEach(section => {
    section.style.display = '';
  });

  // Then, apply the filtering logic
  const jobDescriptions = document.querySelectorAll('div[data-test*="JobDescription"] p.mb-0');
  jobDescriptions.forEach(desc => {
    // Strip inner HTML tags
    let innerText = desc.innerText || "";

    if (innerText.length > charLimit) {
      let parentSection = desc.closest('article.job-tile');
      if (parentSection) {
        parentSection.style.display = 'none';
      }
    }
  });
}