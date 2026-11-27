
import React from 'react';

import {
  Box,
  Container,
  Typography,
  Button,
  Card,
} from '@mui/material';

import {
  SearchRounded,
  AddCircleOutlineRounded,
  ArrowForwardRounded,
  ReportProblemOutlined,
  VerifiedUserOutlined,
} from '@mui/icons-material';

import { Link } from 'react-router-dom';

const COLORS = {
  primary: '#7155D9',
  dark: '#30244F',
  muted: '#786C8B',
  background: '#F3EFFB',
  lavender: '#EEE6FF',
};

const Landing = () => {
  const steps = [
    {
      icon: <ReportProblemOutlined />,
      title: 'Report',
      text: 'Report a lost or found item.',
    },
    {
      icon: <SearchRounded />,
      title: 'Search',
      text: 'Find matching items on campus.',
    },
    {
      icon: <VerifiedUserOutlined />,
      title: 'Claim',
      text: 'Submit a claim for verification.',
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: COLORS.background,
      }}
    >
      {/* NAVBAR */}

      <Box
        sx={{
          bgcolor: '#FCFAFF',
          borderBottom: '1px solid #E3DCF0',
          py: 2,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography
              component={Link}
              to="/"
              sx={{
                fontSize: 27,
                fontWeight: 900,
                color: COLORS.primary,
                textDecoration: 'none',
              }}
            >
              Findora
            </Typography>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                component={Link}
                to="/login"
                sx={{
                  color: COLORS.primary,
                  fontWeight: 700,
                }}
              >
                Login
              </Button>

              <Button
                component={Link}
                to="/register"
                variant="contained"
                sx={{
                  bgcolor: COLORS.primary,
                  borderRadius: '10px',
                  px: 3,
                }}
              >
                Register
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* HERO SECTION */}

      <Box
        sx={{
          background:
            'linear-gradient(120deg, #E6DBFF, #F4EEFF, #EAF7F0)',
          py: 12,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography
            sx={{
              fontSize: 47,
              fontWeight: 900,
              color: COLORS.dark,
              mb: 2,
            }}
          >
            Lost Something?
          </Typography>

          <Typography
            sx={{
              fontSize: 47,
              fontWeight: 900,
              color: COLORS.primary,
              mb: 3,
            }}
          >
            Find It with Findora.
          </Typography>

          <Typography
            sx={{
              fontSize: 16,
              color: COLORS.muted,
              lineHeight: 1.8,
              mb: 4,
            }}
          >
            A simple campus Lost & Found platform
            to report, search and recover belongings.
          </Typography>

          <Button
            component={Link}
            to="/register"
            variant="contained"
            endIcon={<ArrowForwardRounded />}
            sx={{
              bgcolor: COLORS.primary,
              px: 4,
              py: 1.5,
              borderRadius: '11px',
              fontWeight: 800,
            }}
          >
            Get Started
          </Button>
        </Container>
      </Box>

      {/* LOST AND FOUND CARDS */}

      <Container
        maxWidth="lg"
        sx={{ py: 9 }}
      >
        <Typography
          sx={{
            fontSize: 29,
            fontWeight: 800,
            color: COLORS.dark,
            textAlign: 'center',
            mb: 4,
          }}
        >
          What Would You Like to Do?
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 3,
          }}
        >
          {/* LOST ITEM */}

          <Card
            sx={{
              p: 4,
              bgcolor: '#FFF1E2',
              borderRadius: '18px',
              boxShadow: 'none',
              border: '1px solid #F2DFC6',
            }}
          >
            <SearchRounded
              sx={{
                fontSize: 42,
                color: '#B76A16',
                mb: 2,
              }}
            />

            <Typography
              sx={{
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.dark,
                mb: 1,
              }}
            >
              Lost Something?
            </Typography>

            <Typography
              sx={{
                color: COLORS.muted,
                mb: 3,
              }}
            >
              Report your missing item.
            </Typography>

            <Button
              component={Link}
              to="/login"
              variant="contained"
              sx={{
                bgcolor: COLORS.primary,
                borderRadius: '10px',
              }}
            >
              Report Lost Item
            </Button>
          </Card>

          {/* FOUND ITEM */}

          <Card
            sx={{
              p: 4,
              bgcolor: '#E8F8EE',
              borderRadius: '18px',
              boxShadow: 'none',
              border: '1px solid #CAEBD7',
            }}
          >
            <AddCircleOutlineRounded
              sx={{
                fontSize: 42,
                color: '#15803D',
                mb: 2,
              }}
            />

            <Typography
              sx={{
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.dark,
                mb: 1,
              }}
            >
              Found Something?
            </Typography>

            <Typography
              sx={{
                color: COLORS.muted,
                mb: 3,
              }}
            >
              Help someone find their item.
            </Typography>

            <Button
              component={Link}
              to="/login"
              variant="contained"
              sx={{
                bgcolor: '#15803D',
                borderRadius: '10px',
                '&:hover': {
                  bgcolor: '#166534',
                },
              }}
            >
              Report Found Item
            </Button>
          </Card>
        </Box>
      </Container>

      {/* HOW IT WORKS */}

      <Box
        sx={{
          bgcolor: '#EEE6FF',
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontSize: 29,
              fontWeight: 800,
              textAlign: 'center',
              color: COLORS.dark,
              mb: 4,
            }}
          >
            How Findora Works
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(3, 1fr)',
              gap: 3,
            }}
          >
            {steps.map((step, index) => (
              <Card
                key={index}
                sx={{
                  p: 3,
                  textAlign: 'center',
                  bgcolor: '#F9F6FF',
                  borderRadius: '15px',
                  boxShadow: 'none',
                }}
              >
                <Box
                  sx={{
                    color: COLORS.primary,
                    mb: 1,
                    '& svg': { fontSize: 36 },
                  }}
                >
                  {step.icon}
                </Box>

                <Typography
                  sx={{
                    fontSize: 17,
                    fontWeight: 800,
                    color: COLORS.dark,
                    mb: 1,
                  }}
                >
                  {step.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 13,
                    color: COLORS.muted,
                  }}
                >
                  {step.text}
                </Typography>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* FOOTER */}

      <Box
        sx={{
          bgcolor: '#E5D9FA',
          py: 3,
          textAlign: 'center',
        }}
      >
        <Typography
          sx={{
            color: COLORS.muted,
            fontSize: 12,
          }}
        >
          © {new Date().getFullYear()} Findora
          — Campus Lost & Found
        </Typography>
      </Box>
    </Box>
  );
};

export default Landing;
