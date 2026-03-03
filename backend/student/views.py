from django.shortcuts import render
from rest_framework import viewsets
from student.models import Student
from student.serializer import StudentSerializer


class UserViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
