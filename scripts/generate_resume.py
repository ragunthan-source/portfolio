import os

stream_commands = [
    # Header Background
    "0.06 0.09 0.16 rg",
    "0 710 612 82 re f",
    
    # Header Text
    "1 1 1 rg",
    "BT /F1 22 Tf 36 756 Td (RAGUNTHAN P R) Tj ET",
    "0.38 0.75 0.98 rg",
    "BT /F2 11 Tf 36 734 Td (B.E. Computer Science Student  |  Full-Stack & Mobile Developer) Tj ET",
    
    # Sub-header / Contact info bar
    "0.11 0.14 0.22 rg",
    "0 680 612 30 re f",
    "0.85 0.9 0.96 rg",
    "BT /F2 9.5 Tf 36 691 Td (Pollachi, India   |   ragunthan7@gmail.com   |   +91 8122742004   |   github.com/ragunthan-source   |   leetcode.com/u/Ragunthan) Tj ET",
    
    # Section: Professional Summary
    "0.08 0.12 0.2 rg",
    "BT /F1 12 Tf 36 654 Td (PROFESSIONAL SUMMARY) Tj ET",
    "0.2 0.5 0.85 RG 1.5 w",
    "36 647 m 576 647 l S",
    
    "0.18 0.18 0.18 rg",
    "BT /F2 9.5 Tf 36 632 Td (Detail-oriented Computer Science undergraduate with hands-on experience in web and mobile development using) Tj ET",
    "BT /F2 9.5 Tf 36 620 Td (JavaScript, React JS, Flutter, Node.js, and MySQL. Experienced in Git workflows, CI/CD pipelines (Jenkins), and) Tj ET",
    "BT /F2 9.5 Tf 36 608 Td (building secure, scalable applications. National Grand Finalist in Smart India Hackathon 2025.) Tj ET",
    
    # Section: Education
    "0.08 0.12 0.2 rg",
    "BT /F1 12 Tf 36 580 Td (EDUCATION) Tj ET",
    "0.2 0.5 0.85 RG 1.5 w",
    "36 573 m 576 573 l S",
    
    "0.1 0.1 0.1 rg",
    "BT /F1 10.5 Tf 36 558 Td (P.A. College of Engineering and Technology) Tj ET",
    "0.3 0.3 0.3 rg",
    "BT /F2 10 Tf 330 558 Td (B.E. Computer Science   |   Sept 2023 - May 2027) Tj ET",
    "BT /F2 9.5 Tf 36 544 Td (GPA: 7.5 / 10) Tj ET",
    
    # Section: Projects
    "0.08 0.12 0.2 rg",
    "BT /F1 12 Tf 36 516 Td (KEY PROJECTS) Tj ET",
    "0.2 0.5 0.85 RG 1.5 w",
    "36 509 m 576 509 l S",
    
    # Project 1
    "0.1 0.1 0.1 rg",
    "BT /F1 10.5 Tf 36 493 Td (Smart Local Transport Navigation System with Multilingual AI Assistant) Tj ET",
    "0.2 0.2 0.2 rg",
    "BT /F2 9.5 Tf 46 479 Td (- Built a full-stack transport platform with real-time route tracking, location discovery & multilingual support.) Tj ET",
    "BT /F2 9.5 Tf 46 467 Td (- Integrated an AI-powered voice-enabled chatbot for travel assistance in regional languages.) Tj ET",
    "BT /F2 9.5 Tf 46 455 Td (- Implemented QR-based passenger services for digital ticketing and route optimization.) Tj ET",
    "0.35 0.35 0.35 rg",
    "BT /F2 9 Tf 46 443 Td (Tech Stack: Flutter, Node.js, Express.js, MySQL, MongoDB, AI Chatbot, GTFS) Tj ET",
    
    # Project 2
    "0.1 0.1 0.1 rg",
    "BT /F1 10.5 Tf 36 419 Td (Emergency Call App (Updated Version)) Tj ET",
    "0.2 0.2 0.2 rg",
    "BT /F2 9.5 Tf 46 405 Td (- Developed an emergency response mobile application with one-touch emergency alerts for instant distress dispatch.) Tj ET",
    "BT /F2 9.5 Tf 46 393 Td (- Won 3rd Prize in Project Expo 2024 for technical execution and community impact.) Tj ET",
    "0.35 0.35 0.35 rg",
    "BT /F2 9 Tf 46 381 Td (Tech Stack: Flutter, Dart, Android) Tj ET",
    
    # Section: Certifications & Achievements
    "0.08 0.12 0.2 rg",
    "BT /F1 12 Tf 36 353 Td (CERTIFICATIONS & ACHIEVEMENTS) Tj ET",
    "0.2 0.5 0.85 RG 1.5 w",
    "36 346 m 576 346 l S",
    
    "0.2 0.2 0.2 rg",
    "BT /F2 9.5 Tf 36 331 Td (- Smart India Hackathon (SIH) 2025: Grand Finale Participant (National Level)) Tj ET",
    "BT /F2 9.5 Tf 36 319 Td (- Project Expo 2024: 3rd Prize Winner for Emergency Response Mobile Application) Tj ET",
    "BT /F2 9.5 Tf 36 307 Td (- Networking Essentials: Core networking concepts including TCP/IP, HTTP/HTTPS, DNS, and Web Security) Tj ET",
    "BT /F2 9.5 Tf 36 295 Td (- SQL & Relational Databases: Schema design, joins, indexing, CRUD & query optimization) Tj ET",
    "BT /F2 9.5 Tf 36 283 Td (- REST API Design & React JS: RESTful architecture, JWT auth, state management & UI integration) Tj ET",
    
    # Section: Technical Skills
    "0.08 0.12 0.2 rg",
    "BT /F1 12 Tf 36 255 Td (TECHNICAL SKILLS) Tj ET",
    "0.2 0.5 0.85 RG 1.5 w",
    "36 248 m 576 248 l S",
    
    "BT /F1 9.5 Tf 36 233 Td (Frontend:) Tj ET",
    "BT /F2 9.5 Tf 140 233 Td (HTML5, CSS3, JavaScript, React JS, Tailwind CSS, Flutter, Dart) Tj ET",
    
    "BT /F1 9.5 Tf 36 219 Td (Backend & Langs:) Tj ET",
    "BT /F2 9.5 Tf 140 219 Td (Node.js, Express.js, Spring Boot, REST API, PHP, JWT, Java, Python, C) Tj ET",
    
    "BT /F1 9.5 Tf 36 205 Td (Databases:) Tj ET",
    "BT /F2 9.5 Tf 140 205 Td (MySQL, PostgreSQL, MongoDB, Oracle) Tj ET",
    
    "BT /F1 9.5 Tf 36 191 Td (Tools & Platforms:) Tj ET",
    "BT /F2 9.5 Tf 140 191 Td (Git & GitHub, Postman, AWS, Jenkins CI/CD, Linux (Ubuntu/Kali), VS Code) Tj ET",
    
    "BT /F1 9.5 Tf 36 177 Td (Security & Network:) Tj ET",
    "BT /F2 9.5 Tf 140 177 Td (Networking Fundamentals, Web Security (Auth, CSRF, JWT)) Tj ET",
    
    # Footer
    "0.4 0.4 0.4 rg",
    "BT /F2 8.5 Tf 36 40 Td (Ragunthan P R - Academic & Developer Resume) Tj ET"
]

stream_body = "\n".join(stream_commands)
stream_bytes = stream_body.encode("latin-1")

obj1 = "%PDF-1.4\n"
obj2 = "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n"
obj3 = "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n"
obj4 = "3 0 obj\n<<\n  /Type /Page\n  /Parent 2 0 R\n  /MediaBox [0 0 612 792]\n  /Resources <<\n    /Font <<\n      /F1 4 0 R\n      /F2 5 0 R\n    >>\n  >>\n  /Contents 6 0 R\n>>\nendobj\n"
obj5 = "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n"
obj6 = "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"

offset1 = len(obj1.encode('latin-1'))
offset2 = offset1 + len(obj2.encode('latin-1'))
offset3 = offset2 + len(obj3.encode('latin-1'))
offset4 = offset3 + len(obj4.encode('latin-1'))
offset5 = offset4 + len(obj5.encode('latin-1'))
offset6 = offset5 + len(obj6.encode('latin-1'))

obj7_header = f"6 0 obj\n<< /Length {len(stream_bytes)} >>\nstream\n".encode('latin-1')
obj7_footer = "\nendstream\nendobj\n".encode('latin-1')

offset7 = offset6 + len(obj7_header) + len(stream_bytes) + len(obj7_footer)

xref_entries = [
    "0000000000 65535 f \n",
    f"{offset1:010d} 00000 n \n",
    f"{offset2:010d} 00000 n \n",
    f"{offset3:010d} 00000 n \n",
    f"{offset4:010d} 00000 n \n",
    f"{offset5:010d} 00000 n \n",
    f"{offset6:010d} 00000 n \n",
]

xref_table = "xref\n0 7\n" + "".join(xref_entries)
trailer = f"trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n{offset7}\n%%EOF\n"

full_pdf = obj1.encode('latin-1') + obj2.encode('latin-1') + obj3.encode('latin-1') + obj4.encode('latin-1') + obj5.encode('latin-1') + obj6.encode('latin-1') + obj7_header + stream_bytes + obj7_footer + xref_table.encode('latin-1') + trailer.encode('latin-1')

out_path = os.path.join("public", "resume.pdf")
with open(out_path, "wb") as f:
    f.write(full_pdf)

print(f"Generated updated {out_path} ({len(full_pdf)} bytes)")
