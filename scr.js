function readFileContent(file, callback) {
    const reader = new FileReader();
    reader.onload = function(e) {
        callback(e.target.result);
    };
    reader.readAsText(file);
}

document.getElementById('file1').addEventListener('change', function() {
    readFileContent(this.files[0], function(content) {
        document.getElementById('text1').value = content;
    });
});

document.getElementById('file2').addEventListener('change', function() {
    readFileContent(this.files[0], function(content) {
        document.getElementById('text2').value = content;
    });
});

function checkPlagiarism() {
    const text1 = document.getElementById('text1').value.trim();
    const text2 = document.getElementById('text2').value.trim();
    if (!text1 || !text2) {
        alert('Please provide both texts or upload files.');
        return;
    }
    const set1 = new Set(text1.split(/\s+/));
    const set2 = new Set(text2.split(/\s+/));
    const intersection = new Set([...set1].filter(word => set2.has(word)));
    const union = new Set([...set1, ...set2]);
    const similarity = (intersection.size / union.size) * 100;
    document.getElementById('result').textContent = `Similarity: ${similarity.toFixed(2)}%`;

    let highlighted = text1.split(/(\s+)/).map(word =>
        intersection.has(word) ? `<span>${word}</span>` : word
    ).join('');
    document.getElementById('highlightedText').innerHTML = highlighted;
}