import { render, screen, fireEvent } from '@testing-library/react';
import { AlgorithmLab } from '@/app/components/alghoritmLabs';
import { describe, test, expect } from 'vitest';

describe('algorithmlabs tests', () =>{
    test('Kullanıcı yanlış seri no girdiğinde hata mesajı görünmeli', () => {
    render(<AlgorithmLab />);
    
    const input = screen.getByPlaceholderText(/Örn: 224.315.218/i);
    
    // Yanlış bir değer simüle et
    fireEvent.change(input, { target: { value: '111.111.111' } });
    
    expect(screen.getByText(/❌ Geçersiz/i)).toBeInTheDocument();
  });

  test('Doğru veri girildiğinde sonuç kaydedilebilmeli', () => {
    render(<AlgorithmLab />);
    const input = screen.getByPlaceholderText(/Örn: 224.315.218/i);
    // Birden fazla "Sonucu Kaydet" butonu olduğu için ilkini (Seri No için olanı) seçiyoruz
    const saveButtons = screen.getAllByText(/Sonucu Kaydet/i);
    const saveButton = saveButtons[0];

    fireEvent.change(input, { target: { value: '224.113.224' } });
    fireEvent.click(saveButton);

    // Zustand store'a eklenip eklenmediği history kısmında kontrol edilebilir
    expect(screen.getByText(/BAŞARILI/i)).toBeInTheDocument();
  });

})