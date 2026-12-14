import re
from pydantic import BaseModel, EmailStr, field_validator


class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str

    @field_validator("name")
    @classmethod
    def name_must_not_be_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Name is required")
        return cleaned

    @field_validator("password")
    @classmethod
    def password_min_length(cls, value: str) -> str:
        if len(value) < 8:
            raise ValueError("Password must be at least 8 characters long")
        return value


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class ApplicationRequest(BaseModel):
    name: str
    phone: str
    college: str
    degree: str
    passout_year: int
    skills: str = ""

    @field_validator("name", "college", "degree")
    @classmethod
    def required_text(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("This field is required")
        return cleaned

    @field_validator("phone")
    @classmethod
    def phone_must_be_10_digits(cls, value: str) -> str:
        cleaned = value.strip()
        if not re.fullmatch(r"\d{10}", cleaned):
            raise ValueError("Phone must be exactly 10 digits")
        return cleaned

    @field_validator("passout_year")
    @classmethod
    def passout_year_must_be_4_digits(cls, value: int) -> int:
        if value < 1000 or value > 9999:
            raise ValueError("Passout year must be a 4-digit number")
        return value

    @field_validator("skills")
    @classmethod
    def clean_skills(cls, value: str) -> str:
        return value.strip()
