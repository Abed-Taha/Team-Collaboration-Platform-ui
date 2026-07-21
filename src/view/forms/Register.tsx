import Steper from "../../components/Steper";
import React, { useState } from "react";
import CenteredCard from "../../components/CenteredCard";
import { TextField, Typography, Box, Alert, Fade } from "@mui/material";
import { colors } from "../../theme/theme";
import { useMutation } from "@tanstack/react-query";
import { register } from "../../services/authServices";
import type { RegisterPayload } from "../../services/authServices";
import { useNavigate } from "react-router-dom";
import { routes } from "../../routes";

export default function Register() {
    const [activeStep, setActiveStep] = useState(0);
    const maxSteps = 3;
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        age: "",
        email: "",
        password: "",
        companyName: "",
        region: ""
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [globalError, setGlobalError] = useState("");

    // Maps each backend field name to which step it belongs to
    const fieldToStep: Record<string, number> = {
        name: 0,
        age: 0,
        email: 1,
        password: 1,
        company_name: 2,
        region: 2,
    };

    // Maps backend snake_case fields to frontend camelCase keys used in `errors` state
    const backendToFrontendField: Record<string, string> = {
        name: "name",
        age: "age",
        email: "email",
        password: "password",
        company_name: "companyName",
        region: "region",
    };

    const registerMutation = useMutation({
        mutationFn: (payload: RegisterPayload) => register(payload),
        onSuccess: () => {
            navigate(routes.login);
        },
        onError: (error: any) => {
            console.log(error);
            const status = error?.response?.status;
            const data = error?.response?.data;

            // Handle Laravel validation errors (422 Unprocessable Entity)
            if (status === 422 && data?.errors) {
                const laravelErrors: Record<string, string[]> = data.errors;
                const mappedErrors: Record<string, string> = {};
                let earliestStep = maxSteps; // start beyond last step

                for (const [field, messages] of Object.entries(laravelErrors)) {
                    const frontendField = backendToFrontendField[field] ?? field;
                    mappedErrors[frontendField] = messages[0]; // show the first message

                    // Track the earliest step with an error to navigate back to it
                    const step = fieldToStep[field] ?? 0;
                    if (step < earliestStep) {
                        earliestStep = step;
                    }
                }

                setErrors(mappedErrors);
                setGlobalError("Please fix the highlighted fields.");

                // Navigate the user back to the step with the first error
                if (earliestStep < maxSteps) {
                    setActiveStep(earliestStep);
                }
            } else {
                // Generic server error (500, network error, etc.)
                const message = data?.message ?? "Registration failed. Please try again.";
                setGlobalError(message);
            }
        },
    });


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const validateStep = (step: number) => {
        const newErrors: Record<string, string> = {};
        let isValid = true;

        if (step === 0) {
            if (!formData.name.trim()) {
                newErrors.name = "Name is required";
                isValid = false;
            }
            if (!formData.age || isNaN(Number(formData.age)) || Number(formData.age) <= 0) {
                newErrors.age = "Valid age is required";
                isValid = false;
            }
        } else if (step === 1) {
            if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
                newErrors.email = "Valid email is required";
                isValid = false;
            }
            if (!formData.password || formData.password.length < 6) {
                newErrors.password = "Password must be at least 6 characters";
                isValid = false;
            }
        } else if (step === 2) {
            if (!formData.companyName.trim()) {
                newErrors.companyName = "Company name is required";
                isValid = false;
            }
            if (!formData.region.trim()) {
                newErrors.region = "Region is required";
                isValid = false;
            }
        }

        setErrors(newErrors);
        return isValid;
    };

    

    const handleNext = () => {
        if (validateStep(activeStep)) {
            setGlobalError("");
            if (activeStep === maxSteps - 1) {
                registerMutation.mutate({
                    name: formData.name,
                    age: Number(formData.age),
                    email: formData.email,
                    password: formData.password,
                    company_name: formData.companyName,
                    region: formData.region,
                });
            } else {
                setActiveStep((prev) => prev + 1);
            }
        } else {
            setGlobalError("Please fix the errors below before continuing.");
        }
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
        setGlobalError("");
    };

    const renderStepContent = (step: number) => {
        switch (step) {
            case 0:
                return (
                    <Fade in key="step0">
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <Typography variant="h6" sx={{color: colors.label}}>Personal Information</Typography>
                            <TextField
                                fullWidth
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                error={!!errors.name}
                                helperText={errors.name}
                            />
                            <TextField
                                fullWidth
                                label="Age"
                                name="age"
                                type="number"
                                value={formData.age}
                                onChange={handleChange}
                                error={!!errors.age}
                                helperText={errors.age}
                            />
                        </Box>
                    </Fade>
                );
            case 1:
                return (
                    <Fade in key="step1">
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <Typography variant="h6" sx={{color: colors.label}}>Account Details</Typography>
                            <TextField
                                fullWidth
                                label="Email Address"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                error={!!errors.email}
                                helperText={errors.email}
                            />
                            <TextField
                                fullWidth
                                label="Password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                error={!!errors.password}
                                helperText={errors.password}
                            />
                        </Box>
                    </Fade>
                );
            case 2:
                return (
                    <Fade in key="step2">
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <Typography variant="h6" sx={{color: colors.label}}>Work Profile</Typography>
                            <TextField
                                fullWidth
                                label="Company Name"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                error={!!errors.companyName}
                                helperText={errors.companyName}
                            />
                            <TextField
                                fullWidth
                                label="Region"
                                name="region"
                                value={formData.region}
                                onChange={handleChange}
                                error={!!errors.region}
                                helperText={errors.region}
                            />
                        </Box>
                    </Fade>
                );
            default:
                return null;
        }
    };

    return (
        <CenteredCard>
            <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
                Create Account
            </Typography>

            <Box sx={{ minHeight: 60, display: 'flex', alignItems: 'center' }}>
                {globalError && (
                    <Fade in>
                        <Alert severity="error" sx={{ width: '100%' }}>
                            {globalError}
                        </Alert>
                    </Fade>
                )}
            </Box>

            <Box sx={{ minHeight: 250, mb: 2 }}>
                {renderStepContent(activeStep)}
            </Box>

            <Steper 
                steps={maxSteps} 
                activeStep={activeStep} 
                handleNext={handleNext} 
                handleBack={handleBack}
                isSubmitting={registerMutation.isPending}
            />
        </CenteredCard>
    );
}
