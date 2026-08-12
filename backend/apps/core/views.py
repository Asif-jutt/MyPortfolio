"""
Authentication views: Login and Token Refresh.
"""

import jwt
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .serializers import LoginSerializer, RefreshSerializer
from .authentication import generate_access_token, generate_refresh_token
from .throttling import LoginRateThrottle


class LoginView(APIView):
    """
    POST /api/auth/login/
    Validates credentials against env vars and returns JWT token pair.
    """
    throttle_classes = [LoginRateThrottle]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        username = serializer.validated_data['username']
        password = serializer.validated_data['password']

        if username != settings.ADMIN_USERNAME or password != settings.ADMIN_PASSWORD:
            return Response(
                {'detail': 'Invalid credentials'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        access_token = generate_access_token(username)
        refresh_token = generate_refresh_token(username)

        return Response({
            'access': access_token,
            'refresh': refresh_token,
        }, status=status.HTTP_200_OK)


class RefreshView(APIView):
    """
    POST /api/auth/refresh/
    Validates refresh token and returns new access token.
    """

    def post(self, request):
        serializer = RefreshSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        refresh_token = serializer.validated_data['refresh']

        try:
            payload = jwt.decode(
                refresh_token,
                settings.JWT_SECRET_KEY,
                algorithms=['HS256']
            )
        except jwt.ExpiredSignatureError:
            return Response(
                {'detail': 'Refresh token has expired.'},
                status=status.HTTP_401_UNAUTHORIZED
            )
        except jwt.InvalidTokenError:
            return Response(
                {'detail': 'Invalid refresh token.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if payload.get('type') != 'refresh':
            return Response(
                {'detail': 'Invalid token type.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        access_token = generate_access_token(payload.get('username'))

        return Response({
            'access': access_token,
        }, status=status.HTTP_200_OK)


class APIRootView(APIView):
    """
    GET /
    Public root endpoint returning basic API metadata and list of available resources.
    """
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        # We build absolute URLs using request.build_absolute_uri
        return Response({
            "message": "Welcome to Asif Hussain's Portfolio API backend",
            "version": "1.0",
            "endpoints": {
                "auth": request.build_absolute_uri('/api/auth/'),
                "projects": request.build_absolute_uri('/api/projects/'),
                "skills": request.build_absolute_uri('/api/skills/'),
                "experiences": request.build_absolute_uri('/api/experiences/'),
                "contact": request.build_absolute_uri('/api/contact/'),
            }
        }, status=status.HTTP_200_OK)

