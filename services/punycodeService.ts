import punycode from 'punycode';

export const toPunycode = (input: string): string => {
  try {
    // If it's a full domain or email, we want to encode it properly
    return punycode.toASCII(input);
  } catch (e) {
    console.error("Conversion error", e);
    return "Error: Invalid Unicode";
  }
};

export const toUnicode = (input: string): string => {
  try {
    return punycode.toUnicode(input);
  } catch (e) {
    console.error("Conversion error", e);
    return "Error: Invalid Punycode";
  }
};