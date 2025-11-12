# Cloudinary Setup Guide

## Finding Your Cloud Name

Your Cloudinary **cloud name** is NOT "Root". Here's how to find it:

### Method 1: From Dashboard URL
1. Log in to https://cloudinary.com/console
2. Look at the URL in your browser - it will be something like:
   ```
   https://cloudinary.com/console/c-XXXXX/...
   ```
   The part after `/c-` is your cloud name (usually lowercase alphanumeric)

### Method 2: From Dashboard
1. Go to your Cloudinary Dashboard
2. Look at the top of the page - your cloud name is displayed there
3. It's usually something like: `dxyz123abc`, `my-cloud-name`, etc.
4. It's **NOT** the account name (like "DU dusou8tvm")

### Method 3: From Settings
1. Go to Settings → Account
2. Your cloud name is listed there

## Common Cloud Name Format
- ✅ Valid: `dxyz123abc`, `my-cloud`, `jewelry-store`
- ❌ Invalid: `Root`, `My Account`, `DU dusou8tvm`

## Update Your .env File

Once you have your correct cloud name, update `/admin_panel/.env`:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_actual_cloud_name_here
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=jewelry_uploads
```

## Verify Upload Preset

Make sure your `jewelry_uploads` preset is:
1. ✅ **Unsigned** (required for client-side uploads)
2. ✅ Active and saved
3. ✅ Has the correct name (case-sensitive)

## Testing

After updating your `.env` file:
1. Restart your Next.js dev server
2. Try uploading an image again
3. Check the browser console for detailed error messages

## Common Errors

### Error: "Invalid cloud name"
- **Solution**: Make sure your cloud name is correct and doesn't contain spaces or special characters

### Error: "Upload preset not found"
- **Solution**: Verify the preset name matches exactly (case-sensitive)

### Error: "Unauthorized"
- **Solution**: Make sure the upload preset is set to "Unsigned" mode

