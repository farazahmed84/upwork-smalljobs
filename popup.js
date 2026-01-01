document.getElementById('applyFilter').addEventListener('click', function() {
  let charLimit = parseInt(document.getElementById('charLimit').value, 10);
  chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    chrome.tabs.sendMessage(tabs[0].id, {action: "filterJobs", charLimit: charLimit});
  });
});