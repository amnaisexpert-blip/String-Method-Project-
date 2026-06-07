function getText() {
    return document.getElementById("textInput").value;
}

function showResult(value) {
    document.getElementById("result").innerHTML = value;
}

function toUpper() {
    showResult(getText().toUpperCase());
}

function toLower() {
    showResult(getText().toLowerCase());
}

function getLength() {
    showResult("Length: " + getText().length);
}

function trimText() {
    showResult(getText().trim());
}

function charAtMethod() {
    showResult(getText().charAt(0));
}

function sliceMethod() {
    showResult(getText().slice(0, 5));
}

function replaceMethod() {
    showResult(getText().replace("a", "@"));
}

function includesMethod() {
    showResult(getText().includes("a"));
}