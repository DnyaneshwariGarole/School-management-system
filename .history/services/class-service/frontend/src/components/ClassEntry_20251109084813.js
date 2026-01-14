import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Alert,
} from "@mui/material";
import { BrowserQRCodeReader } from "@zxing/browser";
import { QRCodeCanvas } from "qrcode.react";

function ClassEntry() {
  const videoRef = useRef(null);
  const controlsRef = useRef(null);

  const [data, setData] = useState(null);
  const [scanning, setScanning] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const [studentData, setStudentData] = useState({
    name: "",
    batch: "",
    teacher: "",
    timing: "",
  });

  const [qrValue, setQrValue] = useState("");
  const [openQRPopup, setOpenQRPopup] = useState(false);
  const [openQRPreview, setOpenQRPreview] = useState(false);

  // handle input
  const handleChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value,
    });
  };

  // QR code
  const generateQR = () => {
    setQrValue(JSON.stringify(studentData));
    setOpenQRPopup(false);
    setOpenQRPreview(true);
  };

  // QR scanner
  useEffect(() => {
    if (scanning && videoRef.current) {
      const reader = new BrowserQRCodeReader();
      const videoElement = videoRef.current;

      const startScanner = async () => {
        try {
          controlsRef.current = await reader.decodeFromVideoDevice(
            null,
            videoElement,
            (result, error) => {
              if (result) {
                let parsed;
                try {
                  parsed = JSON.parse(result.getText());
                } catch {
                  parsed = { error: `Invalid QR: ${result.getText()}` };
                }
                setData(parsed);
                setScanning(false);
              }
              if (error && !(error.name === "NotFoundException")) {
                console.error(error);
              }
            }
          );
        } catch (err) {
          setErrorMessage("Camera access denied or not available.");
          console.error(err);
        }
      };

      startScanner();

      return () => {
        if (controlsRef.current) {
          controlsRef.current.stop();
          controlsRef.current = null;
        }
        if (videoElement?.srcObject) {
          videoElement.srcObject.getTracks().forEach((track) => track.stop());
        }
      };
    }
  }, [scanning]);

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 8 }}>
      <Typography variant="h4" gutterBottom textAlign="center">
        Class Entry
      </Typography>

      <Button
        variant="contained"
        color="primary"
        size="small"
        sx={{ mb: 3 }}
        onClick={() => setOpenQRPopup(true)}
      >
        Generate QR Code
      </Button>

      {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

      {scanning && (
        <Paper
          elevation={3}
          sx={{
            p: 2,
            mb: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 320,
            mx: "auto",
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            style={{
              width: "280px",
              height: "240px",
              borderRadius: "8px",
              border: "3px solid #1976d2",
            }}
          />
          <Typography variant="body2" sx={{ mt: 1, textAlign: "center" }}>
            Align the QR code inside the frame
          </Typography>
        </Paper>
      )}

      {data && !scanning && (
        <Paper elevation={2} sx={{ p: 3 }}>
          {data.error ? (
            <Typography color="error">{data.error}</Typography>
          ) : (
            <>
              <Typography variant="h6" gutterBottom>
                Student Details
              </Typography>
             <Typography>
  <Typography
    component="span"
    sx={{
      display: "inline-block",
      width: 250,
      "& .MuiInputLabel-root": { transform: "translate(14px, 12px) scale(0.99)" },
      "& .MuiInputLabel-shrink": { transform: "translate(16px, -4px) scale(0.75)" },
      "& .MuiInputBase-root": { minHeight: 40 },
      fontWeight: "bold",
    }}
  >
    Name:
  </Typography>{" "}
  {data.name}
</Typography>

              <Typography>
                <strong>Batch:</strong> {data.batch}
              </Typography>
              <Typography>
                <strong>Teacher:</strong> {data.teacher}
              </Typography>
              <Typography>
                <strong>Timing:</strong> {data.timing}
              </Typography>
            </>
          )}
          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={() => {
              setData(null);
              setScanning(true);
              setErrorMessage(null);
            }}
          >
            Scan Again
          </Button>
        </Paper>
      )}

      {/* QR Code Generator Popup */}
      <Dialog open={openQRPopup} onClose={() => setOpenQRPopup(false)}>
        <DialogTitle>Generate Student QR Code</DialogTitle>
        <DialogContent sx={{ p: 3, textAlign: "center" }}>
          <Box sx={{ width: 400, mx: "auto", textAlign: "center" }}>
            <TextField
              size="small"
              label="Student Name"
              name="name"
              value={studentData.name}
              onChange={handleChange}
              sx={{ mb: 1, width: "70%" , "& .MuiInputLabel-root": { transform: "translate(14px, 12px) scale(0.99)" },
    "& .MuiInputLabel-shrink": { transform: "translate(16px, -4px) scale(0.75)" },  
    
    "& .MuiInputBase-root": { minHeight: 40 }}}
            />
            <TextField
              size="small"
              label="Batch"
              name="batch"
              value={studentData.batch}
              onChange={handleChange}
              sx={{ mb: 1, width: "70%" }}
            />
            <TextField
              size="small"
              label="Teacher"
              name="teacher"
              value={studentData.teacher}
              onChange={handleChange}
              sx={{ mb: 1, width: "70%" }}
            />
            <TextField
              size="small"
              label="Timing"
              name="timing"
              value={studentData.timing}
              onChange={handleChange}
              sx={{ mb: 1, width: "70%" }}
            />

            <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 2 }}>
              <Button variant="contained" onClick={generateQR}>
                Generate
              </Button>
              <Button variant="outlined" onClick={() => setOpenQRPopup(false)}>
                Close
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      {/* QR Code Preview Popup */}
      <Dialog open={openQRPreview} onClose={() => setOpenQRPreview(false)}>
        <DialogTitle>Generated QR Code</DialogTitle>
        <DialogContent sx={{ p: 5, textAlign: "center" }}>
          {qrValue && <QRCodeCanvas value={qrValue} size={200} />}
          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              size="small"
              onClick={() => setOpenQRPreview(false)}
            >
              Close
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
}

export default ClassEntry;
