import pandas as pd
import json
import os

def analyze_excel_file(file_path):
    """Analyze the Excel file and extract all data from all sheets"""
    try:
        # Read all sheets from the Excel file
        excel_file = pd.ExcelFile(file_path)
        sheet_names = excel_file.sheet_names
        
        print(f"Found {len(sheet_names)} sheets: {sheet_names}")
        
        all_data = {}
        
        for sheet_name in sheet_names:
            print(f"\n--- Analyzing Sheet: {sheet_name} ---")
            df = pd.read_excel(file_path, sheet_name=sheet_name)
            
            print(f"Shape: {df.shape}")
            print(f"Columns: {list(df.columns)}")
            print(f"First few rows:")
            print(df.head())
            
            # Convert to dictionary for JSON serialization
            sheet_data = {
                'columns': list(df.columns),
                'rows': df.fillna('').to_dict('records'),
                'shape': df.shape,
                'summary': {
                    'total_rows': len(df),
                    'total_columns': len(df.columns)
                }
            }
            
            all_data[sheet_name] = sheet_data
        
        # Save the extracted data to JSON
        output_file = 'exam_data.json'
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(all_data, f, indent=2, ensure_ascii=False)
        
        print(f"\nData extracted and saved to {output_file}")
        return all_data
        
    except Exception as e:
        print(f"Error analyzing Excel file: {e}")
        return None

if __name__ == "__main__":
    file_path = "CRT_Exam_Preparation.xlsx"
    if os.path.exists(file_path):
        data = analyze_excel_file(file_path)
    else:
        print(f"File {file_path} not found!")