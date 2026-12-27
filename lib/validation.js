const TYPES = ['Good Moral', 'Transcript of Records', 'Certification'];

function validateRequest({ document_type, purpose } = {}) {
  const errors = [];
  const type = String(document_type || '').trim();
  const why = String(purpose || '').trim();

  if (!TYPES.includes(type)) errors.push('Choose a valid document type.');
  if (why.length < 5 || why.length > 255) {
    errors.push('Purpose must be 5–255 characters.');
  }

  return {
    valid: errors.length === 0,
    errors,
    value: { document_type: type, purpose: why }
  };
}

module.exports = { TYPES, validateRequest };