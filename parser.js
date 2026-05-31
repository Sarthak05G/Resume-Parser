const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

function extractName(text) {

  const lines = text.split("\n");

  return lines[0];
}

async function extractText(filePath) {

  if (filePath.endsWith(".pdf")) {

    const dataBuffer = fs.readFileSync(filePath);

    const pdfData = await pdfParse(dataBuffer);

    return pdfData.text;
  }

  else if (filePath.endsWith(".docx")) {

    const result = await mammoth.extractRawText({
      path: filePath,
    });

    return result.value;
  }

  return "";
}

async function parseResume(filePath) {

  try {

    const text = await extractText(filePath);

    console.log(text);

    const emailMatch = text.match(/\S+@\S+\.\S+/);

    const phoneMatch = text.match(/\b\d{10}\b/);

    const skillsList = [
      "javascript",
      "react",
      "node.js",
      "express",
      "mongodb",
      "sql",
      "python",
      "html",
      "css",
      "power bi",
      "machine learning"
    ];

    const foundSkills = skillsList.filter(skill =>
      text.toLowerCase().includes(skill.toLowerCase())
    );

    return {

      name: extractName(text),

      email: emailMatch ? emailMatch[0] : "Not Found",

      phone: phoneMatch ? phoneMatch[0] : "Not Found",

      skills: foundSkills,
    };

  } catch (error) {

    console.log(error);

    return {
      error: "Parsing failed"
    };
  }
}

module.exports = { parseResume };