'use client';

import { useEffect, useState } from 'react';
import {
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  Chip,
  FormControlLabel,
  Checkbox,
  Grid,
  IconButton,
  CircularProgress,
} from '@mui/material';
import { ArrowBack, CloudUpload, Delete, Add } from '@mui/icons-material';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useRouter, useParams } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import api from '@/utils/api';
import toast from 'react-hot-toast';
import { COLORS, CARATS } from '@/utils/constants';
import { uploadMultipleImages } from '@/utils/cloudinary';

interface ProductForm {
  title: string;
  category: string;
  subcategory: string;
  colors: string[];
  carat: string;
  stones: string[];
  price: number;
  description: string;
  isFeatured: boolean;
}

interface ProductPhoto {
  url: string;
  publicId: string;
}

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params?.id as string;
  
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [stones, setStones] = useState<any[]>([]);
  const [photos, setPhotos] = useState<File[]>([]);
  const [existingPhotos, setExistingPhotos] = useState<ProductPhoto[]>([]);
  const [uploading, setUploading] = useState(false);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [qa, setQa] = useState<Array<{ question: string; answer: string }>>([]);

  const { control, register, handleSubmit, watch, setValue, formState: { errors } } = useForm<ProductForm>({
    defaultValues: {
      colors: [],
      stones: [],
      isFeatured: false,
    }
  });

  const selectedCategory = watch('category');

  useEffect(() => {
    if (productId) {
      fetchCategories();
      fetchStones();
      fetchProduct();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  useEffect(() => {
    if (selectedCategory) {
      fetchSubcategories(selectedCategory);
    }
  }, [selectedCategory]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/products/${productId}`);
      const product = response.data;
      
      const categoryId = product.category._id || product.category;
      const subcategoryId = product.subcategory?._id || product.subcategory || '';
      
      // Populate form with existing data
      setValue('title', product.title);
      setValue('category', categoryId);
      setValue('colors', product.colors || []);
      setValue('carat', product.carat || '');
      setValue('stones', product.stones?.map((s: any) => s._id || s) || []);
      setValue('price', product.price);
      setValue('description', product.description || '');
      setValue('isFeatured', product.isFeatured || false);
      
      // Set existing photos
      if (product.photos && product.photos.length > 0) {
        setExistingPhotos(product.photos);
      }
      
      // Set existing Q&A
      if (product.qa && product.qa.length > 0) {
        setQa(product.qa);
      }
      
      // Fetch subcategories for the selected category first, then set subcategory
      if (categoryId) {
        await fetchSubcategories(categoryId);
        // Set subcategory after subcategories are loaded
        if (subcategoryId) {
          setValue('subcategory', subcategoryId);
        }
      }
    } catch (error) {
      toast.error('Failed to fetch product');
      router.push('/products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      setCategories(response.data);
    } catch (error) {
      toast.error('Failed to fetch categories');
    }
  };

  const fetchSubcategories = async (categoryId: string) => {
    try {
      const response = await api.get(`/subcategories?categoryId=${categoryId}`);
      setSubcategories(response.data);
    } catch (error) {
      toast.error('Failed to fetch subcategories');
    }
  };

  const fetchStones = async () => {
    try {
      const response = await api.get('/stones');
      setStones(response.data);
    } catch (error) {
      toast.error('Failed to fetch stones');
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setPhotos([...photos, ...filesArray]);
      
      // Create preview URLs
      const urls = filesArray.map(file => URL.createObjectURL(file));
      setPreviewUrls([...previewUrls, ...urls]);
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    const newPreviews = previewUrls.filter((_, i) => i !== index);
    setPhotos(newPhotos);
    setPreviewUrls(newPreviews);
  };

  const removeExistingPhoto = (index: number) => {
    const newPhotos = existingPhotos.filter((_, i) => i !== index);
    setExistingPhotos(newPhotos);
  };

  const addQA = () => {
    setQa([...qa, { question: '', answer: '' }]);
  };

  const removeQA = (index: number) => {
    setQa(qa.filter((_, i) => i !== index));
  };

  const updateQA = (index: number, field: 'question' | 'answer', value: string) => {
    const updatedQA = [...qa];
    updatedQA[index] = { ...updatedQA[index], [field]: value };
    setQa(updatedQA);
  };

  const onSubmit = async (data: ProductForm) => {
    if (existingPhotos.length === 0 && photos.length === 0) {
      toast.error('Please keep at least one photo or upload a new one');
      return;
    }

    setUploading(true);
    try {
      let allPhotos = [...existingPhotos];
      
      // Upload new images if any
      if (photos.length > 0) {
        const uploadedPhotos = await uploadMultipleImages(photos);
        allPhotos = [...allPhotos, ...uploadedPhotos];
      }

      // Filter out empty Q&A entries
      const validQA = qa.filter(item => item.question.trim() && item.answer.trim());

      // Update product
      await api.put(`/products/${productId}`, {
        ...data,
        photos: allPhotos,
        subcategory: data.subcategory || null,
        qa: validQA,
      });

      toast.success('Product updated successfully');
      router.push('/products');
    } catch (error: any) {
      // Handle Cloudinary errors (they don't have response.data)
      const errorMessage = error.message || error.response?.data?.message || 'Failed to update product';
      console.error('Product update error:', error);
      toast.error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <Layout>
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
            <CircularProgress />
          </Box>
        </Layout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <Layout>
        <Box mb={3}>
          <Button startIcon={<ArrowBack />} onClick={() => router.back()}>
            Back
          </Button>
          <Typography variant="h4" mt={2}>Edit Product</Typography>
        </Box>

        <Paper sx={{ p: 3 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Title"
                  {...register('title', { required: 'Title is required' })}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth error={!!errors.category}>
                  <InputLabel>Category</InputLabel>
                  <Controller
                    name="category"
                    control={control}
                    rules={{ required: 'Category is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        input={<OutlinedInput label="Category" />}
                      >
                        {categories.map((cat) => (
                          <MenuItem key={cat._id} value={cat._id}>
                            {cat.name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors.category && (
                    <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                      {errors.category.message}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Subcategory (Optional)</InputLabel>
                  <Controller
                    name="subcategory"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        input={<OutlinedInput label="Subcategory (Optional)" />}
                      >
                        <MenuItem value="">None</MenuItem>
                        {subcategories.map((subcat) => (
                          <MenuItem key={subcat._id} value={subcat._id}>
                            {subcat.name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Colors</InputLabel>
                  <Controller
                    name="colors"
                    control={control}
                    rules={{ required: 'At least one color is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        multiple
                        input={<OutlinedInput label="Colors" />}
                        renderValue={(selected) => (
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                            {(selected as string[]).map((value) => (
                              <Chip key={value} label={value} />
                            ))}
                          </Box>
                        )}
                      >
                        {COLORS.map((color) => (
                          <MenuItem key={color} value={color}>
                            {color}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth error={!!errors.carat}>
                  <InputLabel>Carat</InputLabel>
                  <Controller
                    name="carat"
                    control={control}
                    rules={{ required: 'Carat is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        input={<OutlinedInput label="Carat" />}
                      >
                        {CARATS.map((carat) => (
                          <MenuItem key={carat} value={carat}>
                            {carat}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors.carat && (
                    <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                      {errors.carat.message}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Stones</InputLabel>
                  <Controller
                    name="stones"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        multiple
                        input={<OutlinedInput label="Stones" />}
                        renderValue={(selected) => (
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                            {(selected as string[]).map((value) => {
                              const stone = stones.find((s) => s._id === value);
                              return <Chip key={value} label={stone?.name} />;
                            })}
                          </Box>
                        )}
                      >
                        {stones.map((stone) => (
                          <MenuItem key={stone._id} value={stone._id}>
                            {stone.name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Price"
                  type="number"
                  {...register('price', {
                    required: 'Price is required',
                    min: { value: 0, message: 'Price must be positive' }
                  })}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={4}
                  {...register('description')}
                />
              </Grid>

              <Grid item xs={12}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6">Q & A</Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Add />}
                    onClick={addQA}
                  >
                    Add Q&A
                  </Button>
                </Box>
                {qa.map((item, index) => (
                  <Box key={index} mb={2} p={2} border="1px solid" borderColor="divider" borderRadius={1}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <Typography variant="subtitle2">Q&A #{index + 1}</Typography>
                      <IconButton
                        size="small"
                        onClick={() => removeQA(index)}
                        color="error"
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                    <TextField
                      fullWidth
                      label="Question"
                      value={item.question}
                      onChange={(e) => updateQA(index, 'question', e.target.value)}
                      margin="normal"
                      size="small"
                    />
                    <TextField
                      fullWidth
                      label="Answer"
                      value={item.answer}
                      onChange={(e) => updateQA(index, 'answer', e.target.value)}
                      multiline
                      rows={2}
                      margin="normal"
                      size="small"
                    />
                  </Box>
                ))}
                {qa.length === 0 && (
                  <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                    No Q&A added. Click "Add Q&A" to add questions and answers.
                  </Typography>
                )}
              </Grid>

              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>Product Photos</Typography>
                
                {/* Existing Photos */}
                {existingPhotos.length > 0 && (
                  <Box mb={2}>
                    <Typography variant="body2" color="text.secondary" mb={1}>
                      Existing Photos
                    </Typography>
                    <Grid container spacing={2}>
                      {existingPhotos.map((photo, index) => (
                        <Grid item xs={6} sm={4} md={3} key={index}>
                          <Box position="relative">
                            <img
                              src={photo.url}
                              alt={`Product ${index}`}
                              style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 8 }}
                            />
                            <IconButton
                              sx={{ position: 'absolute', top: 5, right: 5, bgcolor: 'white' }}
                              size="small"
                              onClick={() => removeExistingPhoto(index)}
                            >
                              <Delete />
                            </IconButton>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}

                {/* Upload New Photos */}
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<CloudUpload />}
                >
                  Upload New Photos
                  <input
                    type="file"
                    hidden
                    multiple
                    accept="image/*"
                    onChange={handlePhotoChange}
                  />
                </Button>

                {/* New Photo Previews */}
                {previewUrls.length > 0 && (
                  <Grid container spacing={2} mt={2}>
                    {previewUrls.map((url, index) => (
                      <Grid item xs={6} sm={4} md={3} key={index}>
                        <Box position="relative">
                          <img
                            src={url}
                            alt={`Preview ${index}`}
                            style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 8 }}
                          />
                          <IconButton
                            sx={{ position: 'absolute', top: 5, right: 5, bgcolor: 'white' }}
                            size="small"
                            onClick={() => removePhoto(index)}
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Controller
                      name="isFeatured"
                      control={control}
                      render={({ field }) => <Checkbox {...field} checked={field.value} />}
                    />
                  }
                  label="Featured Product"
                />
              </Grid>

              <Grid item xs={12}>
                <Box display="flex" gap={2}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={uploading}
                  >
                    {uploading ? 'Updating...' : 'Update Product'}
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => router.back()}
                  >
                    Cancel
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Layout>
    </ProtectedRoute>
  );
}

