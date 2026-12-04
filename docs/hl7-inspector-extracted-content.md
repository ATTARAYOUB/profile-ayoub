# HL7 Inspector — Extracted PowerPoint Content


## ppt/slides/slide1.xml

**Title:** HL7 Inspector

**Text:**
- HL7 Inspector
- A User Guide to Professional Healthcare Interoperability
- hl7-inspector-nu.vercel.app


## ppt/slides/slide2.xml

**Title:** What the tool does

**Text:**
- What the tool does
- HL7 Inspector is a professional healthcare interoperability toolkit designed for 
- engineers to parse, validate, and convert HL7 v2 messages with 
- zero ceremony
-  and 
- complete privacy
- .
- 1
- Input
- Paste, upload, or load a sample message into the delimiter-aware editor.
- 2
- Inspect
- Explore segment-by-segment breakdowns with detailed field-level explanations.
- 3
- Validate
- Automatically check structure against HL7 v2 rules and message-type profiles.
- 4
- Convert
- Export to industry standards: JSON, XML, FHIR R4, or generate ACKs.
- hl7-inspector-nu.vercel.app


## ppt/slides/slide3.xml

**Title:** Read the message before you inspect it

**Text:**
- Read the message before you inspect it
- Segment
- One line = one category (e.g., PID for Patient Identification).
- Field
- Separated by pipes ( | ). PID-5 is always the Patient Name.
- Component
- Separated by carets ( ^ ). Parts of a field, like Family vs. Given name.
- The Standard Delimiters
- |
- Field
- ^
- Component
- ~
- Repetition
- \
- Escape
- &
- Sub-component
- ANATOMY OF PID SEGMENT
- PID
- |
- 1
- |
- |
- 123456^^^MRN
- |
- |
- DOE^JOHN^A
- |
- |
- 19800115
- |
- M
- Two pipes in a row (||) mean an empty field. HL7 Inspector reads these delimiters from the MSH header.
- hl7-inspector-nu.vercel.app


## ppt/slides/slide4.xml

**Title:** 1 · Start with your message

**Text:**
- 1 · Start with your message
- Paste or Type
- Directly paste your HL7 v2 message into the central text area. The parser handles multiple segments automatically.
- Load Sample
- New to HL7? Click 
- Load Sample
-  to 
- populate the editor with a standard 
- ADT^A01 admission message.
- Load Sample
- Upload File
- Process local files directly. The tool reads your message in-browser; your data never leaves your session.
- Upload
- Note:
-  Always use synthetic data for testing. HL7 Inspector is built for privacy-first local processing.
- hl7-inspector-nu.vercel.app


## ppt/slides/slide5.xml

**Title:** 2 · Parse and explore

**Text:**
- 2 · Parse and explore
- MESSAGE OVERVIEW
- Message Type
- ADT^A01
- Version
- 2.5.1
- Control ID
- MSG00001
- Segments
- 7
- SEGMENT EXPLORER (PID)
- Field
- Name
- Raw Value
- Explanation
- PID-3
- Patient ID List
- 123456^^^MRN
- Medical record numbers and assigning authority.
- PID-5
- Patient Name
- DOE^JOHN^A
- Family^Given^Middle^Suffix^Prefix.
- PID-7
- Date of Birth
- 19800115
- Patient's date of birth (YYYYMMDD).
- Click 
- Parse Message
-  to instantly break down every field, component, and repetition with human-readable explanations.
- hl7-inspector-nu.vercel.app


## ppt/slides/slide6.xml

**Title:** 3 · Validate the structure

**Text:**
- 3 · Validate the structure
- ✓ STRUCTURAL VALIDATION APPLIED
- VALID
- INFO 2
- MSH-12 · VAL-VERSION-OK
- HL7 version 2.5.1 recognized. Structural validation rules were applied successfully.
- MSH-9 · VAL-MTYPE
- Message type: ADT^A01^ADT_A01. Parsed from MSH-9 trigger event.
- Trust the Output
- The tool performs real-time structural checks against HL7 v2 rules and specific message-type profiles.
- •
- ERROR:
-  Critical structural failures that block parsing.
- •
- WARNING:
-  Non-compliant field usage or missing required fields.
- •
- INFO:
-  Helpful context about versioning and message types.
- hl7-inspector-nu.vercel.app


## ppt/slides/slide7.xml

**Title:** 4 · Convert and export

**Text:**
- 4 · Convert and export
- JSON
- v2-JSON
- Standards-aware, documented JSON output. Perfect for modern web services and databases.
- Copy JSON
- XML
- v2-XML
- Well-formed and escaped XML output. Fully compatible with legacy systems and SOAP services.
- Copy XML
- FHIR R4
- Mapping
- Generate FHIR R4 Bundles (Patient, Encounter, Observation) automatically from v2 segments.
- Copy FHIR
- ACK
- HL7 ACK
- Generate MSH+MSA responses with AA, AE, or AR outcomes referencing the original Control ID.
- Download ACK
- Use the 
- Copy
-  or 
- Download
-  buttons to quickly export your results to your clipboard or local machine.
- hl7-inspector-nu.vercel.app


## ppt/slides/slide8.xml

**Title:** Use it safely and consistently

**Text:**
- Use it safely and consistently
- ✓
- Privacy First:
-  All messages are processed in-memory. Never store PHI on external servers; use synthetic data 
- for demos.
- ✓
- Delimiter Aware:
-  Always check MSH-1 and MSH-2. HL7 Inspector reads these values dynamically to ensure 
- accurate parsing.
- ✓
- Version Control:
-  Verify the HL7 version in MSH-12. Field meanings change between versions 2.3 and 2.5.1.
- ✓
- Normalize Line Endings:
-  The tool handles \r, \n, and \r\n, so you don't have to clean your input manually.
- hl7-inspector-nu.vercel.app
- hl7-inspector-nu.vercel.app
