import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import MobileStepper from '@mui/material/MobileStepper';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

export interface SteperProps {
  steps: number;
  activeStep: number;
  handleNext: () => void;
  handleBack: () => void;
  isSubmitting?: boolean;
}

export default function Steper({ steps, activeStep, handleNext, handleBack, isSubmitting = false }: SteperProps) {
  const theme = useTheme();

  const nextButtonRef = React.useRef<HTMLButtonElement>(null);
  const backButtonRef = React.useRef<HTMLButtonElement>(null);
  const previousActiveStepRef = React.useRef(activeStep);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;

    if (activeStep === 0 && previousActiveStep === 1) {
      // If the user is going back to the first step, focus the "Next" button.
      nextButtonRef.current?.focus();
    } else if (activeStep === steps - 1 && previousActiveStep === steps - 2) {
      // If the user is going to the last step, focus the "Back" button.
      backButtonRef.current?.focus();
    }

    previousActiveStepRef.current = activeStep;
  }, [activeStep, steps]);

  return (
    <MobileStepper
      variant="progress"
      steps={steps}
      position="static"
      activeStep={activeStep}
      sx={{ width: '100%', flexGrow: 1 , background:'transparent' }}
      slotProps={{
        progress: {
          'aria-label': 'stepper linear progress',
        },
      }}
      nextButton={
        <Button
          size="small"
          onClick={handleNext}
          ref={nextButtonRef}
          disabled={isSubmitting}
          variant={activeStep === steps - 1 ? 'contained' : 'text'}
          sx={activeStep === steps - 1 ? {
            background: 'linear-gradient(135deg, #2F2FE4 0%, #6165E7 100%)',
            color: '#ffffff',
            fontWeight: 'bold',
            px: 2,
            borderRadius: 2,
            '&:hover': {
              background: 'linear-gradient(135deg, #2525c4 0%, #4f53d4 100%)',
            },
          } : {}}
        >
          {activeStep === steps - 1 ? (isSubmitting ? 'Submitting...' : 'Submit') : 'Next'}
          {theme.direction === 'rtl' ? (
            <KeyboardArrowLeft />
          ) : (
            <KeyboardArrowRight />
          )}
        </Button>
      }
      backButton={
        <Button
          size="small"
          onClick={handleBack}
          disabled={activeStep === 0}
          ref={backButtonRef}
        >
          {theme.direction === 'rtl' ? (
            <KeyboardArrowRight />
          ) : (
            <KeyboardArrowLeft />
          )}
          Back
        </Button>
      }
    />
  );
}
