# Deployment Guide

## Environment Configuration for Production

### Clerk Authentication Setup

**For Production Deployment:**
1. Set `CLERK_ENV=prod` (or leave unset - production is default)
2. Ensure these secrets are configured:
   - `VITE_CLERK_PUBLISHABLE_KEY` - Your production Clerk publishable key (pk_live_...)
   - `CLERK_SECRET_KEY` - Your production Clerk secret key (sk_live_...)

**For Development/Testing in Production:**
1. Set `CLERK_ENV=dev` 
2. Ensure these secrets are configured:
   - `VITE_CLERK_PUBLISHABLE_KEY_DEV` - Your development Clerk publishable key (pk_test_...)
   - `CLERK_SECRET_KEY_DEV` - Your development Clerk secret key (sk_test_...)

### Deployment Steps

1. **Set Environment Variables:**
   ```bash
   CLERK_ENV=prod  # Use 'dev' for testing with development Clerk instance
   VITE_CLERK_PUBLISHABLE_KEY=pk_live_your_production_key_here
   CLERK_SECRET_KEY=sk_live_your_production_secret_here
   DATABASE_URL=your_production_database_url
   OPENAI_API_KEY=your_openai_api_key
   ```

2. **Deploy Application:**
   - The application automatically detects the environment
   - Production builds use production Clerk credentials by default
   - Development mode uses development credentials unless overridden

### Troubleshooting

**JWT Signing Key Mismatch Error:**
- This occurs when the client uses tokens from one Clerk instance but the server validates against another
- Solution: Ensure both client and server use matching credentials (both dev or both prod)
- Check that `CLERK_ENV` is set consistently for your deployment environment

**Domain Restrictions:**
- Production Clerk keys are restricted to specific domains
- Ensure your deployment domain is added to your Clerk application settings
- Development keys work on any domain for testing purposes

### Environment Variable Priority

1. **Development Mode** (`NODE_ENV=development`):
   - Uses dev credentials if available, falls back to production credentials
   - Set `CLERK_ENV=prod` to force production credentials in development

2. **Production Mode** (`NODE_ENV=production`):
   - Uses production credentials by default
   - Set `CLERK_ENV=dev` to use development credentials for testing

### Quick Reference

| Environment | CLERK_ENV | Credentials Used |
|-------------|-----------|------------------|
| Development | (unset) | Development (if available) |
| Development | `dev` | Development |
| Development | `prod` | Production |
| Production | (unset) | Production |
| Production | `dev` | Development |
| Production | `prod` | Production |