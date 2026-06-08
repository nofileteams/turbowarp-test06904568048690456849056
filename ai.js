// Name: AI
// ID: nofileteamsaiaddon
// Description: Add a block related to AI
// Original: "https://www.youtube.com/@NOFILE_NOFILEteams"
// License: MPL-2.0

(function (Scratch) {
  'use strict';

  const icon = 'https://nofileteams.github.io/nofile-data/ai-icon.png';
  const geminiModel = 'gemini-2.5-flash';

  let customInstruction = '';

  class AIExtension {
    getInfo() {
      return {
        id: 'aigeminiext',
        name: 'AI',
        description: 'beta',
        color1: '#1565C0',
        color2: '#1976D2',
        color3: '#1E88E5',
        menuIconURI: icon,
        blockIconURI: icon,
        blocks: [
          {
            opcode: 'askAI',
            blockType: Scratch.BlockType.REPORTER,
            text: 'Ask the AI a question [QUERY] the API key is [KEY]',
            arguments: {
              QUERY: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'Hello'
              },
              KEY: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'YOUR_GEMINI_API_KEY_HERE'
              }
            }
          },
          {
            opcode: 'setCustomInstruction',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Set custom instruction to [INSTRUCTION]',
            arguments: {
              INSTRUCTION: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'You are a helpful assistant.'
              }
            }
          }
        ]
      };
    }

    setCustomInstruction(args) {
      customInstruction = args.INSTRUCTION;
    }

    async askAI(args) {
      const query = args.QUERY;
      const apiKey = args.KEY;
      const targetModel = geminiModel;

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${apiKey}`;

      const body = {
        contents: [
          {
            parts: [
              {
                text: customInstruction ? `${customInstruction}\n\n${query}` : query
              }
            ]
          }
        ]
      };

      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        });

        if (!response.ok) {
          return 'Error: Failed to parse AI response.';
        }

        const data = await response.json();

        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text !== undefined && text !== null) {
          return text;
        }
        return 'Error: Failed to parse AI response.';
      } catch (e) {
        return 'Error: Failed to parse AI response.';
      }
    }
  }

  Scratch.extensions.register(new AIExtension());
})(Scratch);