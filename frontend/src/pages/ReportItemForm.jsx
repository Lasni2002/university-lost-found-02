
import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Card,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

import {
  ArrowBackRounded,
  CloudUploadOutlined,
  DeleteOutlineRounded,
} from '@mui/icons-material';

import { Link, useNavigate } from 'react-router-dom';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import dayjs from 'dayjs';
import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  primaryDark: '#5D43C5',
  title: '#30244F',
  muted: '#786C8B',
  background: '#F3EFFB',
  paper: '#FCFAFF',
  border: '#E3DCF0',
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const initialForm = {
  name: '',
  category: '',
  brand: '',
  color: '',
  location: '',
  description: '',
};

const ReportItemForm = ({ type }) => {
  const navigate = useNavigate();

  const reportType = type === 'FOUND' ? 'FOUND' : 'LOST';
  const title = reportType === 'LOST' ? 'Lost' : 'Found';

  const [form, setForm] = useState(initialForm);
  const [itemDate, setItemDate] = useState(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // IMAGE PREVIEW
  useEffect(() => {
    if (!selectedImage) {
      setImagePreview('');
      return;
    }

    const url = URL.createObjectURL(selectedImage);
    setImagePreview(url);

    return () => URL.revokeObjectURL(url);
  }, [selectedImage]);

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError('');
  };

  // SELECT PHOTO
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';

    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setError('Only JPG and PNG images are allowed.');
      return;
    }

    if (file.size === 0 || file.size > MAX_IMAGE_SIZE) {
      setError('Image must be larger than 0 bytes and 5 MB or less.');
      return;
    }

    setSelectedImage(file);
    setError('');
  };

  // REMOVE PHOTO
  const removeImage = () => {
    setSelectedImage(null);
    setError('');
  };

  // UPLOAD PHOTO TO SPRING BOOT
  const uploadImage = async () => {
    if (!selectedImage) return '';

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
      throw new Error(
        'Image upload failed: image URL not returned.'
      );
    }

    return imageUrl.trim();
  };

  // SUBMIT REPORT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || success) return;

    setError('');

    // REQUIRED FIELDS
    if (
      !form.name.trim() ||
      !form.category.trim() ||
      !form.color.trim() ||
      !form.location.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    // DATE VALIDATION
    if (
      !itemDate?.isValid?.() ||
      itemDate.isAfter(dayjs(), 'day')
    ) {
      setError('Please select a valid item date.');
      return;
    }

    // LOGGED-IN USER
    let user = null;

    try {
      user = JSON.parse(
        localStorage.getItem('user') || 'null'
      );
    } catch {
      user = null;
    }

    if (user?.userId == null) {
      navigate('/login', { replace: true });
      return;
    }

    setLoading(true);

    // Helps identify which request failed
    let currentStep = 'save';

    try {
      let imageUrl = '';

      // STEP 1: UPLOAD IMAGE
      if (selectedImage) {
        currentStep = 'upload';
        setLoadingText('Uploading Photo...');

        imageUrl = await uploadImage();
      }

      // STEP 2: SAVE ITEM
      currentStep = 'save';
      setLoadingText('Submitting Report...');

      const payload = {
        type: reportType,
        name: form.name.trim(),
        category: form.category.trim(),
        description: form.description.trim(),
        brand: form.brand.trim(),
        color: form.color.trim(),
        itemDate: itemDate.format('YYYY-MM-DD'),
        location: form.location.trim(),
        imageUrl: imageUrl,
      };

      await axiosClient.post(
        '/items/add',
        payload,
        {
          params: {
            userId: user.userId,
          },
        }
      );

      // STEP 3: SUCCESS
      setSuccess(true);

    } catch (err) {
      console.error(
        `Report failed during ${currentStep}:`,
        err
      );

      const status = err.response?.status;
      const data = err.response?.data;

      if (currentStep === 'upload' && status === 405) {
        setError(
          'Photo upload failed (405). Check POST /api/items/upload-image in Spring Boot.'
        );
      } else if (
        currentStep === 'upload' &&
        status === 404
      ) {
        setError(
          'Photo upload endpoint not found. Check the backend URL and controller.'
        );
      } else if (
        typeof data?.message === 'string' &&
        data.message.trim()
      ) {
        setError(data.message);
      } else if (
        typeof data === 'string' &&
        data.trim() &&
        !data.trim().startsWith('<')
      ) {
        setError(data);
      } else if (!err.response) {
        setError(
          'Cannot connect to the server. Check whether Spring Boot is running.'
        );
      } else {
        setError(
          err.message || 'Failed to submit report.'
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
    ['brand', 'Brand (Optional)', false],
    ['color', 'Color', true],
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        className="findora-fade-in"
        sx={{
          maxWidth: 850,
          mx: 'auto',
          pb: 4,
        }}
      >
        {/* BACK BUTTON */}

        <Button
          component={Link}
          to="/dashboard"
          startIcon={<ArrowBackRounded />}
          disabled={loading}
          sx={{ mb: 2 }}
        >
          Back to Dashboard
        </Button>

        {/* HEADER */}

        <Typography
          sx={{
            fontSize: 26,
            fontWeight: 800,
            color: COLORS.title,
            mb: 0.5,
          }}
        >
          Report {title} Item
        </Typography>

        <Typography
          sx={{
            color: COLORS.muted,
            fontSize: 13.5,
            mb: 3,
          }}
        >
          Enter the item details below.
        </Typography>

        {/* FORM CARD */}

        <Card
          sx={{
            p: 3.5,
            bgcolor: COLORS.paper,
            border: `1px solid ${COLORS.border}`,
            borderRadius: '16px',
            boxShadow: 'none',
          }}
        >
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
          >
            {/* ITEM DETAILS */}

            <Typography
              fontSize={17}
              fontWeight={800}
              color={COLORS.title}
              mb={3}
            >
              Item Details
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(2, minmax(0, 1fr))',
                gap: 2.5,
                mb: 2.5,
              }}
            >
              {fields.map(([name, label, required]) => (
                <TextField
                  key={name}
                  label={label}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required={required}
                  disabled={loading}
                  fullWidth
                  size="small"
                  sx={inputStyle}
                />
              ))}

              {/* DATE */}

              <DatePicker
                label={`Date ${title}`}
                value={itemDate}
                onChange={(value) => {
                  setItemDate(value);
                  setError('');
                }}
                disableFuture
                maxDate={dayjs()}
                format="DD/MM/YYYY"
                disabled={loading}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: 'small',
                    required: true,
                    sx: inputStyle,
                  },
                }}
              />

              {/* LOCATION */}

              <TextField
                label={`Location ${title}`}
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                disabled={loading}
                fullWidth
                size="small"
                sx={inputStyle}
              />
            </Box>

            {/* DESCRIPTION */}

            <TextField
              label="Description (Optional)"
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

            {/* PHOTO UPLOAD */}

            <Typography
              fontSize={17}
              fontWeight={800}
              color={COLORS.title}
              mb={2}
            >
              Item Photo (Optional)
            </Typography>

            <Box
              sx={{
                p: 3,
                bgcolor: COLORS.background,
                border: '1px dashed #CDBCF2',
                borderRadius: '12px',
                textAlign: 'center',
                mb: 3,
              }}
            >
              {imagePreview ? (
                <Box>
                  <Box
                    component="img"
                    src={imagePreview}
                    alt="Selected item"
                    sx={{
                      display: 'block',
                      width: 180,
                      height: 150,
                      maxWidth: '100%',
                      objectFit: 'contain',
                      borderRadius: '10px',
                      mx: 'auto',
                      mb: 2,
                    }}
                  />

                  <Typography
                    fontSize={13}
                    color={COLORS.muted}
                    mb={2}
                    sx={{
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {selectedImage?.name}
                  </Typography>

                  <Button
                    type="button"
                    variant="outlined"
                    color="error"
                    size="small"
                    startIcon={<DeleteOutlineRounded />}
                    onClick={removeImage}
                    disabled={loading}
                  >
                    Remove Photo
                  </Button>
                </Box>
              ) : (
                <Box>
                  <CloudUploadOutlined
                    sx={{
                      fontSize: 36,
                      color: COLORS.primary,
                      mb: 1,
                    }}
                  />

                  <Typography
                    color={COLORS.muted}
                    fontSize={13}
                    mb={2}
                  >
                    JPG or PNG, maximum 5 MB
                  </Typography>

                  <Button
                    component="label"
                    variant="outlined"
                    disabled={loading}
                    sx={{
                      borderRadius: '10px',
                    }}
                  >
                    Choose Photo

                    <input
                      type="file"
                      hidden
                      accept="image/jpeg,image/png"
                      onChange={handleImageChange}
                    />
                  </Button>
                </Box>
              )}
            </Box>

            {/* ERROR NEAR SUBMIT BUTTON */}

            {error && (
              <Alert
                severity="error"
                onClose={() => setError('')}
                sx={{
                  mb: 3,
                  borderRadius: '10px',
                }}
              >
                {error}
              </Alert>
            )}

            {/* BUTTONS */}

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Button
                component={Link}
                to="/dashboard"
                disabled={loading}
                color="inherit"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                sx={{
                  bgcolor: COLORS.primary,
                  borderRadius: '10px',
                  px: 3,
                  py: 1.2,
                  fontWeight: 700,

                  '&:hover': {
                    bgcolor: COLORS.primaryDark,
                  },
                }}
              >
                {loading ? (
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={1}
                  >
                    <CircularProgress
                      size={18}
                      color="inherit"
                    />

                    {loadingText}
                  </Box>
                ) : (
                  `Submit ${title} Report`
                )}
              </Button>
            </Box>
          </Box>
        </Card>

        {/* SUCCESS DIALOG */}

        <Dialog
          open={success}
          onClose={() =>
            navigate('/dashboard', {
              replace: true,
            })
          }
          fullWidth
          maxWidth="xs"
          PaperProps={{
            sx: {
              borderRadius: '16px',
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: 800,
              color: COLORS.title,
            }}
          >
            Report Submitted!
          </DialogTitle>

          <DialogContent>
            <Typography color={COLORS.muted}>
              Your {title.toLowerCase()} item was
              reported successfully.
            </Typography>
          </DialogContent>

          <DialogActions sx={{ p: 2.5 }}>
            <Button
              variant="contained"
              onClick={() =>
                navigate('/dashboard', {
                  replace: true,
                })
              }
              sx={{
                bgcolor: COLORS.primary,
                borderRadius: '10px',
              }}
            >
              Go to Dashboard
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </LocalizationProvider>
  );
};

export default ReportItemForm;
