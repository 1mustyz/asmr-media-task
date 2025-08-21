import os
from datetime import datetime
from fastapi.responses import FileResponse
from app.config import settings

class FileService:
    @staticmethod
    def generate_report_for_user(user: dict) -> FileResponse:
        """Generate and return report file for user"""
        # Ensure reports directory exists
        os.makedirs(settings.reports_directory, exist_ok=True)
        
        pdf_path = os.path.join(settings.reports_directory, "sample_report.pdf")
        
        # Create a sample PDF file if it doesn't exist
        if not os.path.exists(pdf_path):
            with open(pdf_path, "w") as f:
                f.write(f"Sample PDF Report for {user['name']}\n")
                f.write(f"Generated on: {datetime.now()}\n")
                f.write("This is a mock PDF file for demonstration purposes.")
        
        return FileResponse(
            path=pdf_path,
            media_type='application/pdf',
            filename=f"report_{user['name'].replace(' ', '_')}.pdf"
        )