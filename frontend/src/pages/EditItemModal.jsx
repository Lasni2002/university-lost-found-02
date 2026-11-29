
import React, { useEffect, useState } from 'react';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  TextField,
  Button,
  Alert,
  CircularProgress,
  IconButton,
  Typography,
} from '@mui/material';

import {
  CloseRounded,
  SaveRounded,
  CloudUploadOutlined,
  DeleteOutlineRounded,
  ImageOutlined,
} from '@mui/icons-material';

import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  primaryDark: '#5D43C5',
  dark: '#30244F',
  muted: '#786C8B',
  border: '#E3DCF0',
  background: '#F3EFFB',
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const initialForm = {
  name: '',
  category: '',
  brand: '',
  color: '',
  location: '',
  itemDate: '',
  description: '',
  imageUrl: '',
};

// Convert stored image URL to a browser-accessible URL
const getImageSrc = (value) => {
  if (!value || typeof value !== 'string') {
    return '';
  }

  const url = value.trim();

  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  if (url.startsWith('//')) return '';

  const apiBase = axiosClient.defaults.baseURL || '/api';

  const backendOrigin = new URL(
    apiBase,
    window.location.origin
  ).origin;

  if (url.startsWith('/')) {
    return `${backendOrigin}${url}`;
  }

  if (/^(uploads|images)\//i.test(url)) {
    return `${backendOrigin}/${url}`;
  }

  return '';
};

const EditItemModal = ({
  open,
  item,
  onClose,
  onSaved,
}) => {
  const [form, setForm] = useState(initialForm);

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [removeExistingImage, setRemoveExistingImage] =
    useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [error, setError] = useState('');

  // Load item details when opening
  useEffect(() => {
    if (open && item) {
      setForm({
        name: item.name || '',
        category: item.category || '',
        brand: item.brand || '',
        color: item.color || '',
        location: item.location || '',
        itemDate: item.itemDate?.slice(0, 10) || '',
        description: item.description || '',
        imageUrl: item.imageUrl || '',
      });

      setSelectedImage(null);
      setRemoveExistingImage(false);
      setImageFailed(false);
      setError('');
    }
  }, [open, item]);

  // Preview newly selected photo
  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl('');
      return;
    }

    const url = URL.createObjectURL(selectedImage);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [selectedImage]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError('');
  };

  // Select a new photo
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';

    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setError('Please select a JPG or PNG image.');
      return;
    }

    if (file.size === 0 || file.size > MAX_IMAGE_SIZE) {
      setError('Image must be 5 MB or less.');
      return;
    }

    setSelectedImage(file);
    setRemoveExistingImage(false);
    setImageFailed(false);
    setError('');
  };

  // Remove photo from this item
  const handleRemoveImage = () => {
    setSelectedImage(null);
    setRemoveExistingImage(true);
    setImageFailed(false);
    setError('');
  };

  // Close popup
  const handleClose = () => {
    if (loading) return;

    setError('');
    onClose?.();
  };

  // Upload new photo to Spring Boot
  const uploadImage = async () => {
    if (!selectedImage) return form.imageUrl;

    const imageData = new FormData();
    imageData.append('file', selectedImage);

    const response = await axiosClient.post(
      '/items/upload-image',
      imageData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    const imageUrl = response.data?.imageUrl;

    if (
      typeof imageUrl !== 'string' ||
      !imageUrl.trim()
    ) {
      throw new Error('Image upload failed.');
    }

    return imageUrl.trim();
  };

  // Save item changes
  const handleSave = async (e) => {
    e.preventDefault();

    if (loading || item?.itemId == null) {
      return;
    }

    if (!form.name.trim() || !form.category.trim()) {
      setError('Item name and category are required.');
      return;
    }

    setLoading(true);
    setError('');

    let currentStep = 'save';

    try {
      // Step 1 - Keep old photo, remove it,
      // or upload a new photo
      let imageUrl = removeExistingImage
        ? ''
        : form.imageUrl;

      if (selectedImage) {
        currentStep = 'upload';
        setLoadingText('Uploading Photo...');

        imageUrl = await uploadImage();
      }

      // Step 2 - Update item
      currentStep = 'save';
      setLoadingText('Saving Changes...');

      const payload = {
        name: form.name.trim(),
        category: form.category.trim(),
        brand: form.brand.trim(),
        color: form.color.trim(),
        location: form.location.trim(),
        itemDate: form.itemDate,
        description: form.description.trim(),
        imageUrl,
      };

      await axiosClient.put(
        `/items/${encodeURIComponent(item.itemId)}`,
        payload
      );

      // Step 3 - Close popup and refresh reports
      onClose?.();
      onSaved?.();

    } catch (err) {
      console.error('Edit item error:', err);

      const data = err.response?.data;
      const status = err.response?.status;

      if (currentStep === 'upload' && status === 405) {
        setError(
          'Photo upload failed (405). Check the backend upload endpoint.'
        );
      } else if (
        typeof data === 'string' &&
        data.trim() &&
        !data.trim().startsWith('<')
      ) {
        setError(data);
      } else {
        setError(
          data?.message ||
          err.message ||
          'Unable to save changes.'
        );
      }
    } finally {
      setLoading(false);
      setLoadingText('');
    }
  };

  const inputStyle = {
    '& .MuiOutlinedInput-root': {
      bgcolor: '#FFFFFF',
      borderRadius: '10px',
    },
  };

  const fields = [
    ['name', 'Item Name', true],
    ['category', 'Category', true],
    ['brand', 'Brand', false],
    ['color', 'Color', false],
    ['location', 'Location', false],
  ];

  // Choose which image to show
  const currentPhoto = removeExistingImage
    ? ''
    : getImageSrc(form.imageUrl);

  const displayedPhoto = selectedImage
    ? previewUrl
    : currentPhoto;

  return (
    <Dialog
      open={Boolean(open)}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          bgcolor: '#FCFAFF',
          borderRadius: '18px',
          border: `1px solid ${COLORS.border}`,
        },
      }}
    >
      {/* HEADER */}

      <DialogTitle
        sx={{
          px: 3,
          pt: 3,
          pb: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography
          sx={{
            fontSize: 22,
            fontWeight: 800,
            color: COLORS.dark,
          }}
        >
          Edit Item
        </Typography>

        <IconButton
          onClick={handleClose}
          disabled={loading}
          size="small"
        >
          <CloseRounded />
        </IconButton>
      </DialogTitle>

      {/* FORM */}

      <Box component="form" onSubmit={handleSave}>
        <DialogContent
          dividers
          sx={{
            px: 3,
            py: 3,
            borderColor: COLORS.border,
          }}
        >
          {/* ITEM FIELDS */}

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(2, minmax(0, 1fr))',
              gap: 2.5,
              mb: 3,
            }}
          >
            {fields.map(([name, label, required]) => (
              <TextField
                key={name}
                name={name}
                label={label}
                value={form[name]}
                onChange={handleChange}
                required={required}
                disabled={loading}
                fullWidth
                size="small"
                sx={inputStyle}
              />
            ))}

            {/* ITEM DATE */}

            <TextField
              type="date"
              label="Item Date"
              name="itemDate"
              value={form.itemDate}
              onChange={handleChange}
              disabled={loading}
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              sx={inputStyle}
            />
          </Box>

          {/* DESCRIPTION */}

          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            multiline
            rows={3}
            disabled={loading}
            fullWidth
            sx={{
              ...inputStyle,
              mb: 3,
            }}
          />

          {/* PHOTO SECTION */}

          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 800,
              color: COLORS.dark,
              mb: 1.5,
            }}
          >
            Item Photo
          </Typography>

          <Box
            sx={{
              p: 2.5,
              bgcolor: COLORS.background,
              border: '1px dashed #CDBCF2',
              borderRadius: '12px',
              textAlign: 'center',
            }}
          >
            {/* CURRENT OR NEW PHOTO */}

            <Box
              sx={{
                width: 150,
                height: 130,
                mx: 'auto',
                mb: 2,
                bgcolor: '#FFFFFF',
                border: `1px solid ${COLORS.border}`,
                borderRadius: '10px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {displayedPhoto && !imageFailed ? (
                <Box
                  component="img"
                  src={displayedPhoto}
                  alt="Item"
                  onError={() => setImageFailed(true)}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
                />
              ) : (
                <ImageOutlined
                  sx={{
                    fontSize: 45,
                    color: '#A794D5',
                  }}
                />
              )}
            </Box>

            <Typography
              sx={{
                fontSize: 12,
                color: COLORS.muted,
                mb: 2,
                overflowWrap: 'anywhere',
              }}
            >
              {selectedImage
                ? selectedImage.name
                : displayedPhoto
                  ? 'Current Photo'
                  : 'No Photo Selected'}
            </Typography>

            {/* PHOTO BUTTONS */}

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 1.5,
              }}
            >
              <Button
                component="label"
                variant="outlined"
                size="small"
                disabled={loading}
                startIcon={<CloudUploadOutlined />}
                sx={{
                  borderRadius: '9px',
                  color: COLORS.primary,
                }}
              >
                {displayedPhoto ? 'Change Photo' : 'Choose Photo'}

                <input
                  hidden
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={handleImageChange}
                />
              </Button>

              {(selectedImage || form.imageUrl) &&
                !removeExistingImage && (
                  <Button
                    type="button"
                    variant="outlined"
                    color="error"
                    size="small"
                    disabled={loading}
                    startIcon={<DeleteOutlineRounded />}
                    onClick={handleRemoveImage}
                    sx={{ borderRadius: '9px' }}
                  >
                    Remove
                  </Button>
                )}
            </Box>

            <Typography
              sx={{
                fontSize: 11,
                color: COLORS.muted,
                mt: 1.5,
              }}
            >
              JPG or PNG, maximum 5 MB
            </Typography>
          </Box>

          {/* ERROR MESSAGE */}

          {error && (
            <Alert
              severity="error"
              sx={{
                mt: 2,
                borderRadius: '10px',
              }}
            >
              {error}
            </Alert>
          )}
        </DialogContent>

        {/* ACTION BUTTONS */}

        <DialogActions
          sx={{
            px: 3,
            py: 2.5,
            gap: 1.5,
          }}
        >
          <Button
            type="button"
            onClick={handleClose}
            disabled={loading}
            color="inherit"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={
              loading ? (
                <CircularProgress
                  size={18}
                  color="inherit"
                />
              ) : (
                <SaveRounded />
              )
            }
            sx={{
              bgcolor: COLORS.primary,
              borderRadius: '10px',
              px: 3,
              fontWeight: 800,
              '&:hover': {
                bgcolor: COLORS.primaryDark,
              },
            }}
          >
            {loading ? loadingText : 'Save Changes'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default EditItemModal;
