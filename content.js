function fetchContent() {
    // Prepend the page URL to the saved content
    let pageUrl = window.location.href;
    // Assuming the rest of the function processes and saves the content
    let content = `Page URL: ${pageUrl}\n` + getDownloadedContent();
    saveContentToFile(content);
}