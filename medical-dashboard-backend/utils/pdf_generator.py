import io
from fpdf import FPDF
from datetime import datetime

def generate_admission_card(patient_name: str, medical_id: str, temp_password: str) -> io.BytesIO:
    """
    Generates a PDF admission card in memory and returns it as an io.BytesIO buffer.
    """
    pdf = FPDF(orientation="P", unit="mm", format="A4")
    pdf.add_page()
    
    # 1. Page Border (Optional but adds a nice touch)
    pdf.set_line_width(1.0)
    pdf.set_draw_color(0, 51, 102)  # Dark Blue
    pdf.rect(10, 10, 190, 120)       # Box dimensions
    
    # 2. Header
    pdf.set_font("Helvetica", "B", 24)
    pdf.set_text_color(0, 51, 102)
    pdf.cell(0, 20, "CLINOVA DIGITAL SANCTUARY", border=False, align="C", new_x="LMARGIN", new_y="NEXT")
    
    pdf.set_font("Helvetica", "I", 14)
    pdf.set_text_color(100, 100, 100)
    pdf.cell(0, 10, "Patient Admission Card", border=False, align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(10)
    
    # 3. Patient Details Box
    pdf.set_font("Helvetica", "B", 16)
    pdf.set_text_color(0, 0, 0)
    pdf.cell(60, 10, "Name: ", border=False)
    pdf.set_font("Helvetica", "", 16)
    pdf.cell(0, 10, patient_name, border=False, new_x="LMARGIN", new_y="NEXT")
    
    # Important IDs area
    pdf.ln(5)
    
    pdf.set_font("Helvetica", "B", 16)
    pdf.cell(60, 10, "Medical ID: ", border=False)
    pdf.set_font("Courier", "B", 18)  # Courier for ID makes it clear
    pdf.set_text_color(200, 0, 0)     # Red for visibility
    pdf.cell(0, 10, str(medical_id), border=False, new_x="LMARGIN", new_y="NEXT")
    
    pdf.set_text_color(0, 0, 0)
    pdf.set_font("Helvetica", "B", 16)
    pdf.cell(60, 10, "Temp Password: ", border=False)
    pdf.set_font("Courier", "B", 16)
    pdf.cell(0, 10, temp_password, border=False, new_x="LMARGIN", new_y="NEXT")
    
    pdf.ln(15)
    
    # 4. Instructions
    pdf.set_font("Helvetica", "", 12)
    pdf.set_text_color(50, 50, 50)
    instructions = (
        "Welcome to Clinova. Please keep this card secure. "
        "Use your Medical ID and temporary password to log into the Patient Portal. "
        "We recommend changing your password upon first login."
    )
    pdf.multi_cell(0, 8, instructions, align="C")
    
    # Footer timestamp
    pdf.ln(10)
    pdf.set_font("Helvetica", "I", 10)
    pdf.set_text_color(150, 150, 150)
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    pdf.cell(0, 10, f"Generated on: {now}", align="C")
    
    # Output to Memory Buffer
    pdf_buffer = io.BytesIO()
    # fpdf2 allows outputting to a bytearray or passing a buffer
    # .output() returns a bytearray if no filename is specified
    pdf_bytes = pdf.output() 
    pdf_buffer.write(pdf_bytes)
    pdf_buffer.seek(0)
    
    return pdf_buffer
