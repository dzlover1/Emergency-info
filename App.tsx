import React, { useState, useCallback } from 'react';
import qrcode from 'qrcode';
import { UserData, BloodType } from './types';
import { Input } from './components/Input';
import { Button } from './components/Button';
import { QrCodeDisplay } from './components/QrCodeDisplay';
import { UserIcon, PhoneIcon, BloodIcon, LocationIcon, EmergencyIcon, QrIcon, LoadingIcon } from './constants';

const App: React.FC = () => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    phone: '',
    bloodType: BloodType.APositive,
    address: '',
    emergencyContact: '',
  });
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const validateForm = () => {
    const { name, phone, address, emergencyContact } = formData;
    if (!name || !phone || !address || !emergencyContact) {
      setError('All fields except Blood Type are required.');
      return false;
    }
    setError('');
    return true;
  };

  const generateQrCode = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    setQrCodeDataUrl('');
    
    const dataString = `
      EMERGENCY INFORMATION
      ---------------------
      Name: ${formData.name}
      Phone: ${formData.phone}
      Blood Type: ${formData.bloodType}
      Address: ${formData.address}
      Emergency Contact: ${formData.emergencyContact}
    `.trim().replace(/ +/g, ' ');

    try {
      const url = await qrcode.toDataURL(dataString, {
        errorCorrectionLevel: 'H',
        type: 'image/png',
        quality: 0.9,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
      });
      setQrCodeDataUrl(url);
    } catch (err) {
      console.error(err);
      setError('Failed to generate QR code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      bloodType: BloodType.APositive,
      address: '',
      emergencyContact: '',
    });
    setQrCodeDataUrl('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white flex items-center justify-center p-4 font-sans">
      <main className="w-full max-w-4xl mx-auto backdrop-blur-sm bg-black/30 rounded-2xl shadow-2xl shadow-cyan-500/10 overflow-hidden border border-gray-700">
        <div className="grid md:grid-cols-2">
          <div className="p-8 border-b md:border-b-0 md:border-r border-gray-700">
            <header className="mb-8">
              <h1 className="text-3xl font-bold text-cyan-400 tracking-tight">Emergency Info</h1>
              <p className="text-gray-400 mt-2">Generate a QR code with your vital information for emergencies.</p>
            </header>

            <form onSubmit={(e) => { e.preventDefault(); generateQrCode(); }} className="space-y-6">
              <Input
                label="Your Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Jane Doe"
                icon={UserIcon}
              />
              <Input
                label="Your Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="e.g., (123) 456-7890"
                icon={PhoneIcon}
              />
              <Input
                label="Blood Type"
                name="bloodType"
                value={formData.bloodType}
                onChange={handleInputChange}
                icon={BloodIcon}
                isSelect={true}
                options={Object.values(BloodType).map(bt => ({ value: bt, label: bt }))}
              />
              <Input
                label="Your Address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="e.g., 123 Main St, Anytown, USA"
                icon={LocationIcon}
              />
              <Input
                label="Emergency Contact Number"
                name="emergencyContact"
                type="tel"
                value={formData.emergencyContact}
                onChange={handleInputChange}
                placeholder="e.g., (987) 654-3210"
                icon={EmergencyIcon}
              />

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <div className="pt-2">
                <Button type="submit" disabled={isLoading} fullWidth>
                  {isLoading ? (
                    <>
                      <LoadingIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <QrIcon className="-ml-1 mr-3 h-5 w-5" />
                      Generate QR Code
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
          
          <div className="p-8 flex items-center justify-center">
            <QrCodeDisplay
              qrCodeDataUrl={qrCodeDataUrl}
              onReset={handleReset}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
