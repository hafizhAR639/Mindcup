# Security Policy & Best Practices

This document outlines the security measures implemented in MindCup and guidelines for maintaining security during development and deployment.

## Local Development Security

### Environment Variables

Never commit `.env` files to git. Reference `.env.example` for required variables.

```bash
# Backend
cp mindcup-backend/.env.example mindcup-backend/.env
# Update .env with your actual values

# Frontend
# Usually not needed for development, but if added:
cp mindcup-frontend/.env.example mindcup-frontend/.env
```

### Database Credentials

Use strong passwords for local PostgreSQL setup:
- Username: Not 'postgres' (use non-standard names)
- Password: At least 12 characters with mixed case, numbers, special chars
- Store in .env only, never in comments or git

### API Keys & Secrets

**JWT_SECRET**: Generate a strong 32+ character random string
```bash
# Generate secure random key
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**ENCRYPTION_KEY**: Similar requirement for AES-256-GCM
```bash
# Generate new encryption key
node -e "console.log(require('crypto').randomBytes(32).toString('utf-8'))"
```

## Code Security Practices

### Password Hashing

✅ Implemented: bcryptjs with 10 rounds
- Prevents rainbow table attacks
- Computational cost makes brute-force impractical
- Never log or store plaintext passwords

### Data Encryption

✅ Implemented: AES-256-GCM for session notes
- Authenticated encryption (detects tampering)
- Random IV for each encryption
- Authentication tag verifies integrity

### Authentication

✅ Implemented: JWT with 7-day expiration
- Stateless authentication (no session table needed)
- Token includes user ID, email, role
- Always transmitted over HTTPS in production

### CORS Security

✅ Configured: Whitelist specific origins
```env
CORS_ORIGIN=http://localhost:5173,http://localhost:3000
```
- Only allow trusted frontend origins
- Prevent unauthorized cross-origin requests

## Pre-Deployment Checklist

Before any deployment:

1. **Environment Variables**
   - [ ] Generate new JWT_SECRET (not development value)
   - [ ] Generate new ENCRYPTION_KEY
   - [ ] Set strong DB password
   - [ ] Verify NODE_ENV=production

2. **Database**
   - [ ] Use managed database service (DigitalOcean, Railway, etc.)
   - [ ] Enable SSL connections to database
   - [ ] Setup regular automated backups
   - [ ] Test restore procedures

3. **API Security**
   - [ ] Enable HTTPS/TLS only (no HTTP)
   - [ ] Setup rate limiting on auth endpoints
   - [ ] Implement request logging
   - [ ] Monitor for suspicious patterns

4. **Frontend**
   - [ ] Update API_URL to production endpoint
   - [ ] Remove development URLs from build
   - [ ] Test with production backend
   - [ ] Verify no console logs leak sensitive data

5. **Monitoring**
   - [ ] Setup error tracking (Sentry, DataDog, etc.)
   - [ ] Monitor database queries for anomalies
   - [ ] Setup alerts for failed auth attempts
   - [ ] Track API response times

## Incident Response

### If secrets are exposed

1. **Immediately rotate affected secrets:**
   - Generate new JWT_SECRET
   - Generate new ENCRYPTION_KEY
   - Reset database password
   - Revoke any compromised tokens

2. **Audit access logs:**
   - Check for unauthorized API calls
   - Look for unusual database queries
   - Review login attempts

3. **Notify affected users** (if personal data was accessed)

### If database is breached

1. Rotate all passwords immediately
2. Review database backups for timing of breach
3. Audit all user access logs
4. Consider forcing password reset for all users

## Third-Party Dependencies

Regularly audit npm dependencies for vulnerabilities:

```bash
# Check for known vulnerabilities
npm audit

# Update minor/patch versions safely
npm update

# Check individual packages
npm view [package-name] vulnerabilities
```

## Security Testing

### Before each release

1. **Manual security testing:**
   - Try SQL injection attempts (should fail)
   - Test JWT expiration (should block old tokens)
   - Verify encrypted data can't be read without key
   - Test rate limiting

2. **Automated testing:**
   - Add security tests to CI/CD pipeline
   - Use tools like npm audit automatically
   - Check for hardcoded secrets

## Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [JWT Best Practices](https://tools.ietf.org/html/draft-ietf-oauth-jwt-bcp-8-07)
- [Crypto Benchmarking](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)

## Contact

Report security vulnerabilities privately instead of using public issues. Contact: [Your email or reporting process]

---

**Last Updated:** March 2026  
**Version:** 1.0
