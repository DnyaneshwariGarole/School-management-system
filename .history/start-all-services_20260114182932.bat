@echo off
title School Management System - All Services

echo ===============================
echo Starting JAVA Backend Services
echo ===============================

start cmd /k "cd /d C:\Users\DELL\Desktop\School-Management-System\services\parent-service && mvn spring-boot:run"
start cmd /k "cd /d C:\Users\DELL\Desktop\School-Management-System\services\Library-service && mvn spring-boot:run"
start cmd /k "cd /d C:\Users\DELL\Desktop\School-Management-System\services\transport-service && mvn spring-boot:run"

timeout /t 6

echo ===============================
echo Starting NODE + REACT Services
echo ===============================

start cmd /k "cd /d C:\Users\DELL\Desktop\School-Management-System\services && npm start"

echo ===============================
echo All services are starting...
echo ===============================
