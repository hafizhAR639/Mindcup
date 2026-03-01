const crypto = require('crypto');
require('dotenv').config();

const ALGORITHM = 'aes-256-gcm';
const ENCRYPTION_KEY = Buffer.from(
  process.env.ENCRYPTION_KEY || 'your-32-character-encryption-key-1234567890!@',
  'utf-8'
);

// Ensure key is exactly 32 bytes for AES-256
function getEncryptionKey() {
  if (ENCRYPTION_KEY.length < 32) {
    // Pad with zeros if key is too short
    return Buffer.concat([ENCRYPTION_KEY, Buffer.alloc(32 - ENCRYPTION_KEY.length)]);
  }
  return ENCRYPTION_KEY.slice(0, 32);
}

/**
 * Encrypts sensitive data (session notes, user data)
 * @param {string} plaintext - Data to encrypt
 * @returns {object} - Encrypted data with IV, authTag, and metadata
 */
function encryptData(plaintext) {
  try {
    // Generate random IV (Initialization Vector)
    const iv = crypto.randomBytes(16);
    
    // Create cipher
    const cipher = crypto.createCipheriv(ALGORITHM, getEncryptionKey(), iv);
    
    // Encrypt data
    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    // Get authentication tag
    const authTag = cipher.getAuthTag();
    
    return {
      success: true,
      encrypted,
      iv: iv.toString('hex'),
      authTag: authTag.toString('hex'),
      algorithm: 'AES-256-GCM',
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Encryption error:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Decrypts data encrypted with encryptData()
 * @param {object} encryptedData - Object with encrypted, iv, authTag
 * @returns {string|null} - Decrypted plaintext or null if failed
 */
function decryptData(encryptedData) {
  try {
    const { encrypted, iv, authTag } = encryptedData;
    
    if (!encrypted || !iv || !authTag) {
      throw new Error('Missing encryption components (encrypted, iv, or authTag)');
    }
    
    // Create decipher
    const decipher = crypto.createDecipheriv(
      ALGORITHM,
      getEncryptionKey(),
      Buffer.from(iv, 'hex')
    );
    
    // Set authentication tag
    decipher.setAuthTag(Buffer.from(authTag, 'hex'));
    
    // Decrypt data
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error.message);
    return null;
  }
}

module.exports = {
  encryptData,
  decryptData,
  ALGORITHM
};
