import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { CoverageSection } from './components/CoverageSection';
import { BookingSection } from './components/BookingSection';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { Footer } from './components/Footer';
import { FloatingWhatsappButton } from './components/FloatingWhatsappButton';
import { BRAND_NAME, DurationMinutes, MASSAGE_SERVICES } from './data/services';
import { BookingConfirmationRecord, BookingFormInput } from './utils/booking';

const STORAGE_KEY = 'king_massage_last_confirmation';

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  const [selectedDuration, setSelectedDuration] = useState<DurationMinutes>(90);

  const [formData, setFormData] = useState<BookingFormInput>({
    customerName: '',
    customerWhatsapp: '',
    city: 'Jakarta Pusat',
    locationType: 'Rumah',
    address: '',
    serviceId: MASSAGE_SERVICES[0].id,
    duration: 90,
    therapistCount: 1,
    therapistGender: 'Bebas (Tercepat)',
    bookingDate: getTodayDateString(),
    bookingTime: '19:00',
    notes: '',
  });

  const [confirmation, setConfirmation] = useState<BookingConfirmationRecord | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;
      return JSON.parse(saved) as BookingConfirmationRecord;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (confirmation) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(confirmation));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [confirmation]);

  useEffect(() => {
    document.title = `${BRAND_NAME} — Layanan Pijat & Spa Panggilan 24/7`;
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('pesan');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceId: string, duration: DurationMinutes) => {
    setFormData((prev) => ({
      ...prev,
      serviceId,
      duration,
    }));
    setConfirmation(null);
    scrollToBooking();
  };

  const handleChangeDuration = (duration: DurationMinutes) => {
    setSelectedDuration(duration);
    setFormData((prev) => ({
      ...prev,
      duration,
    }));
  };

  const handleSelectCity = (city: string) => {
    setFormData((prev) => ({
      ...prev,
      city,
    }));
    setConfirmation(null);
    scrollToBooking();
  };

  const handleConfirmBooking = (record: BookingConfirmationRecord) => {
    setConfirmation(record);
  };

  const handleResetConfirmation = () => {
    setConfirmation(null);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F7] text-[#111C17]">
      <Navbar onNavigateToBooking={scrollToBooking} />

      <main>
        <HeroSection onStartBooking={scrollToBooking} />

        <ServicesSection
          selectedDuration={selectedDuration}
          selectedServiceId={formData.serviceId}
          onChangeDuration={handleChangeDuration}
          onSelectService={handleSelectService}
        />

        <CoverageSection
          selectedCity={formData.city}
          onSelectCity={handleSelectCity}
        />

        <BookingSection
          formData={formData}
          onChangeFormData={setFormData}
          confirmation={confirmation}
          onConfirmBooking={handleConfirmBooking}
          onResetConfirmation={handleResetConfirmation}
        />

        <TestimonialsAndFaq />
      </main>

      <Footer />
      <FloatingWhatsappButton />
    </div>
  );
}
