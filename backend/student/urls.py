from django.urls import path, include
from rest_framework.routers import DefaultRouter
from student import views

router = DefaultRouter()
router.register("students", views.UserViewSet, basename="student")

urlpatterns = [
    path("", include(router.urls)),
]

