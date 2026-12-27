const { validateRequest } = require('../lib/validation');

describe('validateRequest', () => {
  it('accepts a valid request', () => {
    const r = validateRequest({ document_type: 'Good Moral', purpose: 'scholarship application' });
    expect(r.valid).toBe(true);
    expect(r.errors).toHaveLength(0);
  });

  it('rejects an unknown document type', () => {
    const r = validateRequest({ document_type: 'Diploma', purpose: 'employment' });
    expect(r.valid).toBe(false);
    expect(r.errors).toContain('Choose a valid document type.');
  });

  it.each([
    ['4 characters (below minimum)', false, 'abcd'],
    ['5 characters (exact minimum)', true, 'abcde'],
    ['255 characters (exact maximum)', true, 'x'.repeat(255)],
    ['256 characters (above maximum)', false, 'x'.repeat(256)]
  ])('purpose of %s -> valid: %s', (label, expected, purpose) => {
    expect(validateRequest({ document_type: 'Good Moral', purpose }).valid).toBe(expected);
  });

  it('rejects an empty purpose', () => {
    expect(validateRequest({ document_type: 'Good Moral', purpose: '' }).valid).toBe(false);
  });

  it('rejects a purpose that is only spaces', () => {
    expect(validateRequest({ document_type: 'Good Moral', purpose: '       ' }).valid).toBe(false);
  });

  it('trims surrounding whitespace before measuring', () => {
    const r = validateRequest({ document_type: '  Good Moral  ', purpose: '   scholarship   ' });
    expect(r.value.purpose).toBe('scholarship');
    expect(r.value.document_type).toBe('Good Moral');
  });

  it('accepts ñ and apostrophes', () => {
    expect(validateRequest({ document_type: 'Certification', purpose: "Peñafrancia O'Brien grant" }).valid).toBe(true);
  });

  it('handles a missing body without throwing', () => {
    expect(validateRequest().valid).toBe(false);
  });
});