# CIN checker breakdown

Share link: https://chatgpt.com/share/6b355315-5034-83ec-a555-84f188bb3bf4

_Converted by script from a PDF export of this ChatGPT conversation. Wording is taken from the PDF text; layout (tables, diagrams, line wrapping) may differ from the original._

CIN checker breakdown

---

## You

**tasks(1).md**

Document

```
I have to build this CIN checker for a take home assig
Can you break down the task in simple terms? Also tell
```

_[Note added in conversion: the two lines above are cut off at the right edge in the PDF export; the rest of this first message is not in the file.]_

---

## ChatGPT

Before writing any code, understand one important thing: **FileSure is not asking you to build a complicated company database or a full MCA portal. They want a clean, working CIN/LLPIN validation tool that proves you understand the data format, can build a good user experience, and know how to use AI properly.**

I went through your `tasks.md` . Let's break it down.

### 1. What exactly are they asking you to build?

You have to build a **CIN Checker web application** .

Imagine a user has a list of Indian company identification numbers and wants to understand what each number represents.

Instead of checking each number manually, they should be able to:

1. Open your website.

2. Paste multiple CINs and LLPINs.

3. Click a Check button.

4. See whether each number is valid.

5. See the information encoded inside each number.

For example, the input could look like this:

**Enter CINs and LLPINs**

L17110MH1973PLC019786  
AAA-1234  
INVALID123

**Example input**

Your application should process every line separately and show the results.

### 2. What information should your application display?

This is the most important part of the assignment.

The task explicitly mentions six things that your application must identify.

| **Requirement** | **What it means** |
|---|---|
| Valid or invalid | Is the identification number in the correct format? |
| Company or LLP | What type of entity does it identify? |
| Listed or unlisted | Is the company listed or unlisted? |
| State | Which Indian state is encoded in the CIN? |
| Year of incorporation | In which year was the company incorporated? |
| Company type | Public, private, government, one-person company, etc. |

Let's understand these using the example from the assignment.

#### Example CIN:

```
 L17110MH1973PLC019786
```

A CIN has 21 characters. It contains different sections, and each section represents particular company information.

**Understanding the CIN structure**

### L17110MH1973PLC019786

| **L** | Listing status |
|---|---|
| **17110** | Industry / economic activity code |
| **MH** | State code (Maharashtra) |
| **1973** | Year of incorporation |
| **PLC** | Company type code |
| **019786** | Registration number |

These are the six sections of the example CIN, not six separate fields of output.

Your application should research and implement the actual CIN and LLPIN formats.

**Important:** Do not just check whether the input has 21 characters. You must also validate the individual sections, their allowed values and their positions.

### 3. How should the final application work?

Here is the expected user journey.

### CIN Checker

Validate Indian company and LLP identification numbers.

**Input**

L17110MH1973PLC019786  
AAA-1234

**Check numbers**

**Results**

| **L17110MH1973PLC019786** | **Valid** |
|---|---|

Entity: Company  
Listing: Listed  
State: Maharashtra  
Incorporation year: 1973  
Type: Public Limited Company

| **AAA-1234** | **Valid format** |
|---|---|

Entity: LLP  
LLPIN format validated

Illustrative UI. Actual results must follow your researched validation rules.

You should also show meaningful error messages for invalid entries.

For example:

Wrong length: "CIN must contain exactly 21 characters."  
Unsupported state code: "Invalid state code."  
Incorrect structure: "CIN format is invalid."  
Empty input: "Please enter at least one CIN or LLPIN."

Don't just show a generic red "Invalid" message.

### 4. What will FileSure actually evaluate?

This is where you should pay close attention.

Their evaluation criteria are mentioned in the assignment.

### A. User experience (UX)

They will open your website without any instructions.

They should immediately understand:

What the website does.

Where to paste the numbers.  
How to check them.  
Where to see the results.

#### What you should aim for:

A simple interface with a clear heading, short description, large input area, visible action button and readable results.

### B. UI design

They specifically mention:

Layout  
Typography  
Spacing  
Colours

This means a working application alone is not enough.

Avoid making it look like a basic college practical with default HTML input boxes and buttons.

Use consistent spacing, a limited colour palette, readable fonts and clear visual hierarchy.

### C. Mobile responsiveness

They will check your application on:

Laptop  
Mobile phone

Your input area, buttons and result cards should work properly on smaller screens.

Avoid fixed-width layouts that cause horizontal scrolling.

### D. Empty, incorrect and very long inputs

**Very important evaluation area**

They specifically mention these three situations.

| **Test scenario** | **Expected behaviour** |
|---|---|
| Empty input | Show a helpful message |
| Incorrect input | Explain exactly what is wrong |
| Very long input | Handle multiple entries without breaking |

Also consider:

Duplicate CINs.  
Extra spaces.  
Blank lines between entries.  
Lowercase input.  
A mixture of CINs and LLPINs.  
Valid and invalid numbers together.

These additional cases are sensible tests, even though not all are individually listed in the assignment.

### 5. What technology should you use?

The assignment doesn't force you to use any particular framework.

Since you're building with React and Vite, this is a reasonable stack.

**React**

Build the user interface and reusable components.

**Vite**

Run and build the frontend application.

**Tailwind CSS**

Create responsive styling and layouts.

**JavaScript**

Implement CIN parsing, LLPIN validation and error handling.

**Vercel**

Deploy your website and get a public link.

You do not necessarily need a backend or database for this assignment. The requested task is primarily format validation and decoding, which can be implemented in the frontend.

### 6. What mistakes should you avoid?

These are the mistakes I would pay particular attention to.

| **Mistake** | **What to do instead** |
|---|---|
| Checking only CIN length | Validate every section |
| Treating every 21-character string as valid | Check the actual format |
| Ignoring LLPINs | Support both CIN and LLPIN |
| Showing generic error messages | Explain the exact validation failure |
| Hardcoding one example | Support different valid formats |
| Making a desktop-only design | Test mobile responsiveness |
| Crashing on large inputs | Handle multiple lines safely |
| Not researching CIN codes | Research before implementing |
| Deploying without testing | Test the live website too |
| Forgetting the AI chat folder | Export and include your actual chats |

One particularly important point: **format validation is not the same as verifying a company's existence in MCA records.**

The assignment asks you to decode the identification number. It does not explicitly require live MCA API integration or checking whether a company is currently active.

Don't waste your limited time building an unnecessary database integration.

### 7. What exactly do you need to submit?

This part is just as important as the application itself.

FileSure requires four deliverables.

### Submission checklist

| **Submission progress** | **0/4 completed** |
|---|---|

Live website link (publicly accessible, no sign-in required)

Public GitHub repository containing all code

Full, unedited AI conversations saved as Markdown files inside ai-chats/

A 5-minute project demonstration video (maximum 10 minutes)

#### Pay special attention to the AI chat requirement.

They explicitly want to see how you work with AI.

They require:

Full conversations, not summaries.  
Your actual prompts and the AI's responses.  
Markdown `.md` files.  
A folder named `ai-chats` in your GitHub repository.  
Share links to the conversations as well.

Don't ask AI to recreate or rewrite your chat history.

### What should your demo video contain?

They want you to explain your project as if you were in a live interview.

Cover these six things:

1. What you built — demonstrate the application.

2. How the parts connect — show how input becomes output.

3. Your decisions — explain why you chose your approach.

4. How you steered AI — explain your prompting process.

5. What AI got wrong — show an actual example.

6. How you fixed it — explain how you identified and corrected the issue.

They specifically say not to read a prepared AI-generated script. Speak naturally and explain your own work.

### 8. How I would divide the 3-hour development task

The assignment estimates approximately three hours, so avoid spending too much time on unnecessary features.

| **Time** | **Work** |
|---|---|
| 0–30 min | Research CIN and LLPIN formats |
| 30–60 min | Build validation and parsing logic |
| 60–110 min | Build the React interface |
| 110–135 min | Test valid, invalid and edge cases |
| 135–155 min | Improve responsive UI and fix bugs |
| 155–180 min | Deploy and prepare submission |

Remember that the deadline in your assignment is **31 December 2026, 11:59 PM IST** .

### 9. My final understanding of what FileSure wants

I would summarise the assignment in four expectations:

**Technical correctness**

Your CIN and LLPIN validation should actually work, including meaningful error handling.

**Good design**

Your application should look polished, intuitive and responsive.

**AI collaboration**

They want evidence that you can prompt AI, identify incorrect outputs and improve them.

**Ownership**

You should be able to demonstrate the application and explain your decisions confidently.

**My biggest advice:** Don't focus only on making the website look beautiful. A beautiful CIN checker that incorrectly decodes company information will not be a good submission.

First get the validation logic correct, then build a polished interface around it.

Your next step should be researching the complete CIN and LLPIN formats and converting that research into clear validation rules before writing the React components.

---

## You

Okay lets first understand CIN. I know it is 21 characters but what does each character actually represent?  
Explain with a real example like L17110MH1973PLC019786. I want to understand the positions and not just memorize the format.

---

## ChatGPT

Let's understand CIN from the inside. The easiest way is to think of a CIN as a **21-character identification code in which different positions carry different information about a registered Indian company.**

You already know that a CIN has 21 characters. Now let's understand why those characters are arranged in that particular order.

### 1. First, look at the real example

```
 L17110MH1973PLC019786
```

Instead of reading it as one long string, divide it into six sections:

### L | 17110 | MH | 1973 | PLC | 019786

| **L** | **17110** | **MH** |
|---|---|---|
| Position 1 | 2–6 | 7–8 |
| Listing status | Activity code | State |
| **1973** | **PLC** | **019786** |
| 9–12 | 13–15 | 16–21 |
| Incorporation year | Company type | Registration number |

Position numbers are counted from left to right, starting at 1.

Now let's understand each section.

### 2. Position 1: Listing status (`L`)

**1 character**

The first character tells us whether the company is listed on a stock exchange.

There are two common values:

| **Character** | **Meaning** |
|---|---|
| `L` | Listed company |
| `U` | Unlisted company |

In our example:

```
 L17110MH1973PLC019786
```

The first character is `L` .

This tells us that the CIN indicates a listed company.

#### Understand the difference:

Listed: Shares are listed on a recognised stock exchange.  
Unlisted: Shares are not listed on a stock exchange.

For your project, you can decode this position directly.

### 3. Positions 2–6: Industry code (`17110`)

**5 digits**

These five digits represent the company's economic activity or industry classification.

This is based on the National Industrial Classification (NIC).

Think of it this way:

A company might work in:

Manufacturing  
Software development  
Food processing  
Construction  
Financial services

The industry code helps classify the company's primary economic activity.

In our example:

```
 L[17110]MH1973PLC019786
```

`17110` is the industry code.

**Important:** Don't assume that every five-digit number is a valid industry code. Your application should check it against the relevant NIC classification.

The code alone also doesn't tell you everything about what a company currently does.

### 4. Positions 7–8: State code (`MH`)

**2 characters**

These two letters represent the state or territory associated with the company's registration.

For example:

| **Code** | **State** |
|---|---|
| MH | Maharashtra |
| DL | Delhi |
| KA | Karnataka |
| GJ | Gujarat |
| TN | Tamil Nadu |
| UP | Uttar Pradesh |
| TS | Telangana |
| WB | West Bengal |

In our example:

```
 L17110[MH]1973PLC019786
```

`MH` means Maharashtra.

Why is this useful?

Suppose someone gives you a CIN and asks where the company was registered. You can extract the state code without searching the entire number.

One detail: this is encoded registration information, not necessarily the company's current operating location.

### 5. Positions 9–12: Year of incorporation (`1973`)

**4 digits**

This is probably the simplest section.

It tells you the year in which the company was incorporated.

In our example:

```
 L17110MH[1973]PLC019786
```

The company was incorporated in 1973.

For your application, you should extract these four characters and validate that they represent a plausible year.

Don't confuse incorporation year with:

The year the company started a new business.  
The year it became listed.  
The year it changed its name.

These are different things.

### 6. Positions 13–15: Company type (`PLC`)

**3 characters**

This section tells you the company's legal classification.

In our example:

```
 L17110MH1973[PLC]019786
```

`PLC` represents a Public Limited Indian Non-government Company.

Some other codes you may encounter include:

| **Code** | **Meaning** |
|---|---|
| PLC | Public Limited Company |
| PTC | Private Limited Company |
| OPC | One Person Company |
| GOI | Union Government Company |
| SGC | State Government Company |
| FLC | Public Limited Foreign Company |
| FTC | Private Limited Foreign Company |
| NPL | Section 25 company (legacy classification) |

Notice something important:

`PLC` and `PTC` are not the same.

A public limited company and a private limited company have different legal structures.

For your checker, this section is particularly important because the user explicitly wants to know the company type.

Also, don't assume this is a complete list of every possible code. Research the relevant MCA classifications and legacy codes before implementing your lookup.

### 7. Positions 16–21: ROC registration number (`019786`)

**6 digits**

These final six digits represent the company's registration number assigned through the Registrar of Companies (ROC).

In our example:

```
 L17110MH1973PLC[019786]
```

The registration number helps distinguish this company from other companies registered with the ROC.

Notice that it starts with `0` .

That is why you should treat this section as a **string** , not a JavaScript number.

If you convert `019786` into a number, it becomes `19786` , and you lose the original six- character representation.

### 8. Now decode the complete CIN yourself

### Complete CIN decoding

### L17110MH1973PLC019786

**Listing status**  
Listed

**Industry code**  
17110

**Registration state**  
Maharashtra

**Incorporation year**  
1973

**Company type**  
Public Limited

**ROC registration number**  
019786

**In simple English:**

This CIN represents a listed public limited Indian non-government company, associated with Maharashtra, incorporated in 1973, with industry classification code 17110 and ROC registration number 019786.

| Source references for the structure: | mcacdm.nic.in +2 . |
|---|---|

### 9. How this understanding helps you build the checker

This is where the theory becomes useful for your assignment.

Your JavaScript code should not treat the CIN as one random 21-character string.

Instead, it should break the number into meaningful pieces.

For example, conceptually:

```
const cin = "L17110MH1973PLC019786";

const listingStatus = cin[0];
const industryCode = cin.slice(1, 6);
const stateCode = cin.slice(6, 8);
const incorporationYear = cin.slice(8, 12);
const companyType = cin.slice(12, 15);
const registrationNumber = cin.slice(15, 21);
```

Why these positions?

JavaScript uses zero-based indexing:

| **CIN position** | **JavaScript index** |
|---|---|
| 1 | 0 |
| 2–6 | 1–5 |
| 7–8 | 6–7 |
| 9–12 | 8–11 |
| 13–15 | 12–14 |
| 16–21 | 15–20 |

This is the basic parsing logic you'll eventually use.

**But remember:** Extracting these values doesn't automatically mean the CIN is valid. Validation comes next.

### 10. Check your understanding

Let's see whether you understand the positions rather than just memorising them.

| **CIN mini quiz** | **0/5 answered** |
|---|---|

1. **If a CIN starts with U, what does it mean?**

Listed company

Unlisted company

Union Government company

2. **Which positions contain the state code?**

2–6

7–8

9–12

3. **What does 1973 represent in our example?**

Registration number

Industry code

Year of incorporation

4. **Why should 019786 be stored as a string?**

To preserve the leading zero

Because it is a state code

Because it is a year

5. **Which section tells you whether the company is public or private?**

First character

Positions 13–15

Last six characters

**Check my answers**

**One important takeaway for your project:** A CIN is structured identification data. You can decode its six sections using positions, but to validate it properly you must also check whether those codes and combinations are allowed.

Next, we should understand the difference between **format validation, code validation and actual MCA company verification** . That distinction will determine how accurately your CIN checker works.

---

## You

Wait, is the format always exactly the same? What about government companies, section 8 companies, one person companies etc.  
Please check the actual MCA rules and reliable sources. Don't just assume based on the example. Also explain LLPIN separately because i think its format is different.

---

## ChatGPT

You're right to question the format before implementing it. There are some important distinctions here, especially between **company type, company category, and company sub- category** . They are not interchangeable.

I checked the MCA's published material and government documentation. The key conclusion is:

#### The CIN has a fixed 21-character structure, but the three-character company classification

**code can vary.** Government companies, Section 8 companies and One Person Companies need to be understood separately because they are not all represented in the CIN in the same way.

Let's break this down carefully.

### 1. Is the CIN format always the same?

Yes, the standard CIN structure remains 21 characters.

### L17110MH1973PLC019786

| **L** | **17110** | **MH** | **1973** | **PLC** | **019786** |
|---|---|---|---|---|---|
| 1 | 2–6 | 7–8 | 9–12 | 13–15 | 16–21 |

Standard CIN structure. The sections retain their positions, although their values vary.

The six sections are:

1. Listing status

2. Industry classification

3. State code

4. Incorporation year

5. Company classification code

6. ROC registration number

| The MCA-related metadata documentation describes this same structure. | mcacdm.nic.in +1 |
|---|---|

One correction to keep in mind: CIN is often casually called a 21-digit number, but it is actually a **21-character alphanumeric identifier** .

### 2. What happens with government companies?

This is where the fifth section becomes important.

The three characters at positions 13–15 indicate the company's ownership/classification code.

Some documented codes include:

| **Code** | **Meaning** |
|---|---|
| PLC | Public Limited Indian Non-government Company |
| PTC | Private Limited Indian Non-government Company |
| GOI | Union Government Company |
| SGC | State Government Company |
| FLC | Public Limited Foreign Company |
| FTC | Private Limited Foreign Company |

These codes are also documented in the Government of India's Annual Survey of Industries

| instruction manual. | MoSPI +1 |
|---|---|

For example, imagine a CIN with this structure:

```
 U12345DL2020GOI123456
```

Here:

`U` : Unlisted  
`12345` : Industry code  
`DL` : Delhi  
`2020` : Incorporation year  
`GOI` : Union Government Company  
`123456` : ROC registration number

This is an illustrative structure, not a verified company's CIN.

Similarly, `SGC` identifies a State Government Company.

**Important:** Don't classify a company as government-owned simply because its name contains words such as India, National or Government. Use the actual classification information.

### 3. What about One Person Companies (OPC)?

An OPC is a type of private company under Section 2(62) of the Companies Act, 2013.

It is not a separate type of business identifier. It still receives a CIN.

The distinction is:

CIN identifies the company.  
OPC describes its legal company structure.

MCA's company incorporation information recognises OPCs as a separate incorporation

| category. | Ministry of C… +1 |
|---|---|

For your application, do not automatically assume that every private company is an OPC.

Also, don't assume that `OPC` is necessarily the CIN code for every One Person Company. The CIN's three-character code and the company's legal class are different pieces of information.

### 4. What about Section 8 companies?

This is another important distinction.

A Section 8 company is incorporated for objectives such as:

Promoting education  
Charity  
Social welfare  
Science and research  
Environmental protection  
Sports and other specified objectives

It is governed by Section 8 of the Companies Act, 2013.

The MCA has a dedicated incorporation process for Section 8 companies, including specific

| Memorandum and Articles of Association forms. | Ministry of C… +1 |
|---|---|

But here's the important part:

#### Section 8 is a legal classification under the Companies Act, not a universal three-character

**CIN code.**

A Section 8 company can have a CIN just like other companies.

You should not create a rule such as:

```
if (companyType === "SEC") {
  return "Section 8 Company";
}
```

That would be an unsupported assumption.

To reliably identify Section 8 status, you would need company master data or the relevant MCA records.

### 5. The important distinction: Company class vs category vs sub-category

I want you to understand this because it affects your project output.

The MCA's own INC-12 instructions distinguish these fields:

| **Field** | **What it tells you** | **Example** |
|---|---|---|
| Class | Public, Private, OPC | Private |
| Category | Legal liability structure | Company limited by shares |
| Sub-category | Ownership structure | Indian Non-Government Company |

The MCA documentation says these details are populated from the company master associated with the CIN. They are not all necessarily recoverable from the three characters alone.

Ministry of C… +1

For example:

A company can be private and also be a Section 8 company.

A company can be private and also be an OPC.  
A company can be government-owned and have its own ownership classification.

These classifications describe different aspects of a company.

**For your checker:** Decode what the CIN actually contains. Do not claim to know additional legal characteristics unless you have a reliable source for them.

### 6. LLPIN: A completely different format

Now let's move to LLPIN.

LLPIN stands for **Limited Liability Partnership Identification Number** .

A company gets a CIN. A Limited Liability Partnership gets an LLPIN.

They are different legal entities registered under different legislation:

Company → Companies Act, 2013.  
LLP → Limited Liability Partnership Act, 2008.

The MCA's FiLLiP instruction kit confirms that LLP incorporation involves allotment of an LLPIN.

Ministry of C… +1

### LLPIN structure

A commonly used domestic LLPIN format is:

### AAA-1234

| **AAA** | **-** | **1234** |
|---|---|---|
| First 3 letters | Separator | Last 4 digits |

Eight visible characters including the hyphen.

The significant parts are:

| **Position** | **Content** |
|---|---|
| 1–3 | Alphabetic series |
| 4 | Hyphen |
| 5–8 | Four-digit numeric serial |

For example, `AAA-1234` follows this structural pattern.

Unlike CIN, LLPIN does not encode:

State  
Incorporation year  
Industry  
Listing status  
Public/private classification

So you cannot decode an LLP's state or incorporation year just by looking at its LLPIN.

You would need to retrieve those details from MCA records.

MCA's forms also distinguish LLPIN from CIN, FLLPIN and FCRN, which are separate identifiers.

Ministry of C… +1

### 7. CIN vs LLPIN: Side-by-side comparison

| **Feature** | **CIN** | **LLPIN** |
|---|---|---|
| Used for | Companies | LLPs |
| Length | 21 characters | 8 including hyphen |
| Structure | 6 sections | 3 letters + hyphen + 4 digits |
| State encoded | Yes | No |
| Year encoded | Yes | No |
| Industry encoded | Yes | No |
| Listing encoded | Yes | No |
| Company classification | Yes | No |

One useful distinction: MoSPI describes LLPIN as a unique seven-character alphanumeric code, while the commonly displayed certificate format separates the three letters and four digits with

| a hyphen. | GitHub +1 |
|---|---|

### 8. What should you implement in your CIN checker?

I recommend separating your logic into three levels.

### Your validation architecture

**Level 1: Basic format validation**

Is it a CIN or LLPIN?  
Is the length correct?  
Are letters and digits in the correct positions?

**Level 2: Section validation**

Is the listing character allowed?  
Is the state code recognised?  
Is the year plausible?  
Is the company classification code recognised?  
Is the industry code valid?

**Level 3: MCA record verification (optional enhancement)**

Does the identifier exist in MCA records?  
Does the company name match?  
What is its actual legal class, category and sub-category?  
What is its current registration status?

Levels 1 and 2 can be implemented using your own validation rules and reference data.

Level 3 requires access to reliable company records. A correctly structured CIN does not automatically prove that a company exists.

### 9. Reliable references to keep for development

These are the documents I would use rather than relying on random CIN-format blogs.

1. MCA Corporate Data Management – CIN metadata — CIN positions and company fields.

2. MoSPI Annual Survey of Industries instruction manual — CIN structure and government ownership codes.

3. MCA SPICe+ incorporation FAQs — OPC and Section 8 incorporation information.

4. MCA INC-12 instruction kit — Class, category and sub-category distinctions.

5. MCA FiLLiP instruction kit — LLP incorporation and LLPIN allotment.

6. MCA LLP Form 3 FAQs — How MCA distinguishes LLPIN, CIN and other identifiers.

**One research limitation:** I found authoritative documentation for the main CIN structure and the listed government-company codes, but not a complete current MCA-published master list of every three-character CIN classification code. I would not pretend that a short list from a commercial website is exhaustive.

### 10. Before we write code, remember these four things

CIN structure is fixed, but its values vary.  
Government ownership codes are different from ordinary public/private classifications. Section 8 and OPC are legal classifications, not simply interchangeable CIN codes. LLPIN is a separate identifier and cannot be decoded using CIN rules.

My recommendation is to understand the validation rules completely before building the parser. That will prevent us from writing incorrect assumptions into the application.

#### Next, we should build a complete CIN reference table: accepted listing characters, state

**codes, NIC codes, and company-type codes, separating officially supported codes from codes that need further verification.**

---

## You

Can you make a proper reference table for CIN positions, allowed values and their meanings? Include LLPIN rules too.  
I want to use this table while writing the validation logic so please mention anything that can cause false valid results.

---

## ChatGPT

### CIN & LLPIN validation reference — FileSure project

This is the reference I recommend using while implementing your validation logic. I've separated **structural rules, recognised values, additional company classifications, and checks that require MCA records** .

One important principle before we start:

**Core rule** A structurally valid CIN or LLPIN is not necessarily a registered or active entity.

Your application should distinguish:

**Format valid:** The identifier follows the expected structure.  
**Code valid:** Its component codes are recognised.  
**MCA verified:** The identifier matches an actual MCA record.

These should never be treated as the same result.

### 1. CIN — complete position reference

A domestic company CIN has 21 characters.

### L17110MH1973PLC019786

| **L** | **17110** | **MH** | **1973** | **PLC** | **019786** |
|---|---|---|---|---|---|
| 1 | 2–6 | 7–8 | 9–12 | 13–15 | 16–21 |

Character positions, counted from 1.

### A. Position-by-position rules

| **Position** | **Length** | **Field** | **Expected format** |
|---|---|---|---|
| 1 | 1 | Listing status | `L` or `U` |
| 2–6 | 5 | Industry/NIC code | Five digits |
| 7–8 | 2 | State/ROC jurisdiction code | Two letters |
| 9–12 | 4 | Incorporation year | Four digits |
| 13–15 | 3 | Company classification code | Three letters |
| 16–21 | 6 | ROC registration number | Six digits |

The structural pattern is:

```
^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$
```

This is a **structural pattern** , not a complete validity test.

The MCA SPICe+ documentation confirms that a five-digit NIC code is selected during

| incorporation and that class, category and sub-category are separate fields. | Ministry of C… +1 |
|---|---|

### B. Position 1 — Listing status

| **Allowed value** | **Meaning** |
|---|---|
| `L` | Listed |
| `U` | Unlisted |

#### Validation rule:

Accept uppercase `L` and `U` .  
Reject other letters and digits.  
If you support lowercase input, normalise it to uppercase before checking.

Important: This represents the listing classification encoded in the CIN. Do not use it as a live stock-exchange listing check. Current listing status should be verified separately.

### C. Positions 2–6 — Industry code

| **Rule** | **Requirement** |
|---|---|
| Length | Exactly 5 |
| Characters | Digits only |
| Reference | NIC classification |
| Meaning | Economic activity classification |

Example: `17110`

The code should be checked against the appropriate NIC-2008 classification reference, rather than accepting every five-digit number.

The MCA SPICe+ FAQ confirms that applicants select five-digit NIC codes, with one selected as

| the primary NIC code used in the CIN. | Ministry of C… +1 |
|---|---|

**False-valid risk:** A value such as `99999` passes the numeric pattern but should not automatically be considered a valid NIC code.

Also, the NIC code represents the activity selected at registration; it may not describe the

| company's current business. | final_Report_sub… |
|---|---|

### D. Positions 7–8 — State code

These two characters represent the state or registration jurisdiction associated with the CIN.

A useful initial reference table is:

| **Code** | **State / jurisdiction** |
|---|---|
| AN | Andaman and Nicobar Islands |
| AP | Andhra Pradesh |
| AR | Arunachal Pradesh |
| AS | Assam |
| BR | Bihar |
| CH | Chandigarh |
| CG | Chhattisgarh |
| DD | Daman and Diu (legacy) |
| DL | Delhi |
| DN | Dadra and Nagar Haveli (legacy) |
| GA | Goa |
| GJ | Gujarat |
| HP | Himachal Pradesh |
| HR | Haryana |
| JH | Jharkhand |
| JK | Jammu and Kashmir |
| KA | Karnataka |
| KL | Kerala |
| LA | Ladakh |
| LD | Lakshadweep |
| MH | Maharashtra |
| ML | Meghalaya |
| MN | Manipur |
| MP | Madhya Pradesh |
| MZ | Mizoram |
| NL | Nagaland |
| OD | Odisha |
| PB | Punjab |
| PY | Puducherry |
| RJ | Rajasthan |
| SK | Sikkim |
| TN | Tamil Nadu |
| TR | Tripura |
| TS | Telangana |
| UK | Uttarakhand |
| UP | Uttar Pradesh |
| WB | West Bengal |

**Important implementation note:** Treat this as a jurisdiction reference, not proof that every code is currently valid for every incorporation period.

In particular:

`DD` and `DN` are legacy jurisdiction codes.  
Historical records may contain older codes.  
Newer state/UT arrangements should not cause old CINs to be rejected automatically. The state code does not prove the company's current registered-office location.

I would maintain the jurisdiction list as a separate data file so you can update it without changing your validation function.

### E. Positions 9–12 — Incorporation year

| **Rule** | **Requirement** |
|---|---|
| Length | Exactly 4 |
| Characters | Digits only |
| Meaning | Year of incorporation |

Examples:

| **Value** | **Structural result** |
|---|---|
| `1973` | Correct format |
| `2020` | Correct format |
| `20AB` | Invalid |
| `123` | Invalid |
| `0000` | Reject |

Additional checks:

Reject impossible calendar years.  
Do not assume that the year must be recent.  
Do not reject an older company simply because it predates the Companies Act, 2013. Use the incorporation date in MCA records for authoritative verification.

### F. Positions 13–15 — Company classification

This section needs extra care because many online CIN guides mix up company classification codes and legal classifications.

Here are commonly documented CIN codes:

| **Code** | **Commonly documented meaning** |
|---|---|
| `PLC` | Public Limited Indian Non-government Company |
| `PTC` | Private Limited Indian Non-government Company |
| `GOI` | Union Government Company |
| `SGC` | State Government Company |
| `FLC` | Public Limited Foreign Company |
| `FTC` | Private Limited Foreign Company |
| `NPL` | Section 25 / not-for-profit legacy classification |

The government statistical documentation identifies several of these ownership and company-

| type codes. | final_Report_… +1 |
|---|---|

**Important limitation**

Do not treat this as an exhaustive, current MCA code list. I could not establish a complete official MCA-published list of all historical and current three-character CIN codes.

#### What about OPC and Section 8?

This is where you must avoid a common implementation mistake.

| **Company characteristic** | **What it means** | **Can CIN alone reliably establish it?** |
|---|---|---|
| Public | Company legal class | Partially, through the classification code |
| Private | Company legal class | Partially, through the classification code |
| OPC | One Person Company | Requires company master verification |
| Section 8 | Special legal status | Requires company master verification |
| Government-owned | Ownership classification | Some ownership information is encoded |
| Listed | Stock exchange listing | Encoded listing indicator, but not live |
| classification | verification |  |

The MCA itself treats company type, class, category and sub-category as separate

| incorporation fields. | Ministry of C… +2 |
|---|---|

For your application, I recommend displaying:

`PLC` → Public Limited Indian Non-government Company  
`PTC` → Private Limited Indian Non-government Company  
`GOI` → Union Government Company  
`SGC` → State Government Company  
Other recognised codes → Their documented classification  
Unrecognised code → Unknown classification; do not invent a meaning

Do not automatically turn every private company into an OPC or every non-profit company into a Section 8 company.

### G. Positions 16–21 — ROC registration number

| **Rule** | **Requirement** |
|---|---|
| Length | Exactly 6 |
| Characters | Digits only |
| Meaning | Registration serial number |

Examples:

| **Value** | **Structural result** |
|---|---|
| `019786` | Correct format |
| `000001` | Correct format |
| `12345` | Invalid |
| `12AB56` | Invalid |

**Very important for JavaScript:** Keep this value as a string.

```
const registrationNumber = cin.slice(15, 21);
```

Never convert it to a number because you will lose leading zeroes.

Also, a six-digit registration number can have the correct format without actually being assigned to a registered company.

### 2. LLPIN — separate validation reference

LLPIN stands for Limited Liability Partnership Identification Number.

It is not a CIN with a different prefix. It is a different identifier assigned to an LLP.

The commonly displayed domestic LLPIN format is:

### AAA-1234

| **AAA** | **-** | **1234** |
|---|---|---|
| 1–3 | 4 | 5–8 |
| Letters | Hyphen | Digits |

### LLPIN position reference

| **Position** | **Length Allowed format** | **Meaning** |
|---|---|---|
| 1–3 | 3 Alphabetic | Alphabetic series |
| 4 | 1 Hyphen `-` | Separator |
| 5–8 | 4 Numeric | Serial portion |

The structural regex is:

```
^[A-Z]{3}-[0-9]{4}$
```

Examples:

| **Input** | **Format result** |
|---|---|
| `AAA-1234` | Pass |
| `ABC-0001` | Pass |
| `XYZ-9876` | Pass |
| `AA-1234` | Fail |
| `AAAA-1234` | Fail |
| `ABC1234` | Fail |
| `ABC-12A4` | Fail |
| `123-ABCD` | Fail |

These are format examples, not claims that the corresponding LLPs exist.

#### What cannot be decoded from LLPIN?

Unlike CIN, LLPIN does not contain separate fields for:

State  
Incorporation year  
Industry  
Listing status  
Public/private status

You need MCA master data to retrieve those details.

| MCA's Form 3 FAQ distinguishes domestic LLPIN from CIN, FLLPIN and FCRN. | Ministry of C… +1 |
|---|---|

A technical nuance: MoSPI describes LLPIN as a unique seven-character alphanumeric code, while the commonly displayed domestic certificate representation uses three letters, a hyphen and four digits. The hyphen is a separator, not an eighth significant identifier character.

GitHub +1

For this assignment, I would implement the commonly displayed domestic format and keep foreign LLP identifiers separate rather than accepting them as ordinary domestic LLPINs.

### 3. Most important: False-valid cases

This is probably the most useful section when you write your validation logic.

A false-valid result happens when your application accepts an identifier that looks correct but contains invalid or unsupported information.

Here are the cases you should test.

| **Input / situation** | **Why it is dangerous** | **Correct handling** |
|---|---|---|
| `X17110MH1973PLC019786` | Invalid listing character | Reject |
| `LABCDEMH1973PLC019786` | Industry code isn't numeric | Reject |
| `L99999MH1973PLC019786` | Numeric doesn't prove valid NIC code | Check NIC reference |
| `L17110ZZ1973PLC019786` | Unknown state code | Reject or flag for historical review |
| `L17110MH20ABPLC019786` | Invalid year format | Reject |
| `L17110MH0000PLC019786` | Impossible year | Reject |
| `L17110MH1973XYZ019786` | Unknown classification | Flag as unknown |
| `L17110MH1973PLCABCDEF` | Registration number isn't numeric | Reject |
| `L17110MH1973PLC000001` | May not exist in MCA records | Do not claim MCA verified |
| `AAA-9999` | Correct LLPIN structure | Do not claim existence |
| `ABC1234` | Missing hyphen | Reject |
| `ABC-12A4` | Alphabet in numeric section | Reject |

### Other edge cases worth testing

#### 1. Leading and trailing spaces

```
  L17110MH1973PLC019786
```

Trim surrounding whitespace before validation.

#### 2. Lowercase input

```
l17110mh1973plc019786
```

You can normalise it to uppercase.

#### 3. Duplicate entries

If the user pastes the same CIN twice, decide whether to show both entries or flag the duplicate. Don't silently produce confusing results.

#### 4. Blank lines

```
L17110MH1973PLC019786

AAA-1234
```

Ignore empty lines rather than treating them as invalid identifiers.

#### 5. Mixed inputs

```
L17110MH1973PLC019786
AAA-1234
INVALID123
```

Your checker must process each line independently. One invalid entry must not stop the entire batch.

#### 6. Historical identifiers

Don't reject a CIN just because it uses an older jurisdiction or classification code. Historical identifiers need appropriate reference data and, where necessary, MCA verification.

### 4. Recommended validation architecture

I would implement the following structure in your React project.

### Validation decision flow

**User enters an identifier**  
**Trim spaces and normalise case**

**Identify CIN or LLPIN**

| **CIN** | **LLPIN** |
|---|---|
| 21 characters | 8 displayed characters |
| Check six sections | Check 3 letters |
| Check reference codes | Check hyphen |
| Decode fields | Check 4 digits |

**Return individual results and specific errors**

### 5. JavaScript reference implementation

Here is a starting point for your validation module. It deliberately separates format validation from reference-data validation.

```
const CIN_REGEX =
  /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/;

const LLPIN_REGEX =
  /^[A-Z]{3}-[0-9]{4}$/;

function validateIdentifier(value) {
  const id = value.trim().toUpperCase();

  if (CIN_REGEX.test(id)) {
    return validateCIN(id);
  }

  if (LLPIN_REGEX.test(id)) {
    return {
      type: "LLP",
      formatValid: true,
      message: "LLPIN format is valid"
    };
  }

  return {
    type: "Unknown",
    formatValid: false,
    message: "Invalid CIN or LLPIN format"
  };
}

function validateCIN(cin) {
  const result = {
    type: "Company",
    formatValid: true,
    listingStatus: cin[0],
    industryCode: cin.slice(1, 6),
    stateCode: cin.slice(6, 8),
    year: cin.slice(8, 12),
    companyCode: cin.slice(12, 15),
    registrationNumber: cin.slice(15, 21)
  };

  return result;
}
```

This is only the structural starting point. You still need to add:

NIC reference checking.  
State/jurisdiction reference checking.  
Year plausibility checks.  
Classification code lookup.  
Specific error reporting.

Do not label the returned result simply `Valid` if you have only checked its regex.

### 6. Official and supporting references

These are the resources I'd keep open while implementing the project.

**Ministry of Corporate Affairs**

SPICe+ FAQs — NIC codes and separate company classification fields. Central Registration Centre FAQs — Section 8 incorporation.  
One Person Company FAQs — OPC rules.  
MCA Find CIN — Official identifier lookup.  
FiLLiP instruction kit — LLP incorporation.  
MCA Form 3 LLP FAQs — LLPIN and other identifier distinctions.

**Ministry of Statistics and Programme Implementation**  
Industrial classification report — Industry classification and historical CIN information.

**Supporting reference**  
CIN format explanation — Convenient secondary reference, not a substitute for MCA documentation.

### 7. My recommended scope for your FileSure assignment

Since this is a three-hour take-home assignment, I'd divide the implementation into these priorities:

| **Priority** | **Feature** | **Importance** |
|---|---|---|
| 1 | CIN and LLPIN structural validation | Essential |
| 2 | CIN field extraction | Essential |
| 3 | Specific error messages | Essential |
| 4 | Recognised state and classification lookup | Important |
| 5 | NIC code reference validation | Important |
| 6 | Historical code handling | Improvement |
| 7 | Live MCA record verification | Optional, not explicitly required |

**One final caution:** The assignment asks you to show company type, but a CIN alone cannot reliably reveal every legal characteristic such as OPC or Section 8 status. Your UI should distinguish decoded information from information that needs MCA verification.

My suggestion is to build a small `cinReferenceData.js` file containing your verified lookup tables, and keep `validateCIN.js` responsible for the actual validation. This will make your code much easier to test, explain and correct when AI suggests something inaccurate.

---

## You

I want to use React and Vite for this project. Is that enough or do we need backend also?  
The task is mainly checking the format and extracting information from CIN/LLPIN. I want to keep it simple but not make it look like a basic college project.

---

## ChatGPT

Yes! **React + Vite is enough for this assignment. You do not need a backend for the core functionality.**

In fact, I'd recommend building this as a frontend-only application. It will be simpler to develop, easier to deploy and perfectly suitable for format validation and information extraction.

But let's make sure we don't compromise on quality.

### 1. Do we need a backend?

Let's look at what your application actually needs to do.

| **Functionality** | **Backend required?** |
|---|---|
| Accept multiple CINs/LLPINs | No |
| Validate 21-character CIN | No |
| Validate LLPIN format | No |
| Extract state and year | No |
| Identify listing status | No |
| Decode recognised company codes | No |
| Show validation errors | No |
| Handle duplicate entries | No |
| Store reference codes | No |
| Verify actual MCA registration | Yes, an external data source or API is needed |

All the essential requirements can run directly in the browser using JavaScript.

**My recommendation:** Don't introduce Flask, Node/Express or a database just to validate strings. That would add unnecessary complexity.

### 2. Recommended technology stack

**React**

**Core** Components, input handling, results and application state.

**Vite**

**Core** Development server and production build.

**Tailwind CSS**

**Recommended** Responsive layouts, typography and styling.

**Lucide React**

**Recommended** Clean icons for buttons, status and navigation.

**Vercel**

**Deployment** Free hosting for the public website.

### 3. How I would structure your project

Don't put all your validation logic inside `App.jsx` .

Keep the application organised into small components and separate utility files.

```
cin-checker/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── InputSection.jsx
│   │   ├── ResultCard.jsx
│   │   ├── SummaryCards.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── utils/
│   │   ├── validateCIN.js
│   │   ├── validateLLPIN.js
│   │   ├── parseCIN.js
│   │   └── referenceData.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── ai-chats/
│
├── package.json
└── README.md
```

What each part does:

| **File** | **Responsibility** |
|---|---|
| `InputSection.jsx` | Multiline input and Check button |
| `ResultCard.jsx` | Display individual CIN/LLPIN results |
| `SummaryCards.jsx` | Total, valid and invalid counts |
| `validateCIN.js` | CIN validation |
| `validateLLPIN.js` | LLPIN validation |
| `parseCIN.js` | Extract CIN sections |
| `referenceData.js` | State, NIC and classification lookup tables |
| `App.jsx` | Connect everything |

This structure will also make it easier to explain your project during the interview.

### 4. What should the website actually look like?

I wouldn't make it look like a traditional college project with a heading, textarea and a plain table.

I'd go for a clean, professional SaaS-style interface.

Here is the direction I'd recommend:

| **FileCheck** | **CIN & LLPIN** |
|---|---|

### Company identity,

### decoded.

Validate and understand Indian company identification numbers in seconds.

| **Enter identifiers** | One per line |
|---|---|

L17110MH1973PLC019786  
AAA-1234  
Enter another identifier...

| Supports CIN and LLPIN | **Multiple entries** |
|---|---|

**Check identifiers**

| **12** | **10** | **2** |
|---|---|---|
| Total | Valid format | Invalid |
| **L17110MH1973PLC019786** | **Format valid** |  |

COMPANY · CIN

| Listing status | **Listed** |
|---|---|
| State | **Maharashtra** |
| Incorporation year | **1973** |
| Company type code | **PLC** |

Illustrative interface, not live validation results.

Suggested visual direction: minimal, professional, neutral backgrounds, clear typography and restrained green status indicators.

### 5. Features that will make it feel like a real product

I'd include these:

| **Feature** | **Why it matters** |
|---|---|
| Multiline paste | Main assignment requirement |
| Individual result cards | Easy to understand results |
| Summary counts | Quickly understand batch results |
| Specific error messages | Better validation experience |
| Copy results | Practical utility |
| Clear all button | Easy to start again |
| Example input | Helps first-time users |
| Responsive design | Laptop and mobile support |
| Loading/processing state | Better interaction feedback |

One additional idea: show a small label distinguishing **Format Valid** from **MCA Verified** . Since you aren't connecting to MCA, never display the latter.

### 6. How to start the project

Open PowerShell in the folder where you want to create the project.

Run these commands one by one:

#### Step 1 — Create the React + Vite project

```
npm create vite@latest cin-checker -- --template react
```

#### Step 2 — Enter the project

```
cd cin-checker
```

#### Step 3 — Install dependencies

```
npm install
npm install lucide-react
npm install -D tailwindcss @tailwindcss/vite
```

#### Step 4 — Start the development server

```
npm run dev
```

We'll configure Tailwind for the installed version before using its classes.

### 7. One decision before we build

I recommend the following scope:

| **Frontend-only architecture** | **Recommended** |
|---|---|

React + Vite  
No backend  
No database  
No login  
No unnecessary API calls  
Separate validation and reference-data modules  
Deploy on Vercel  
Public GitHub repository

This is enough to deliver a proper take-home project, not just a basic college assignment.

**My suggestion:** Build the validation engine first, test it thoroughly, and then create the interface around it. That way, good design won't hide incorrect validation logic.

---

## You

Okay let's go with React + Vite and javascript for now.  
Before writing code tell me how you would structure the project. I want validation logic separate from UI components so that it is easier to test and maintain.  
Also explain what each file will do. Don't generate all files yet.

---

## ChatGPT

Perfect. We'll use **React + Vite + JavaScript** , and keep the validation engine completely separate from the UI.

My approach is to make the project modular from the beginning, so if we later add more validation rules or MCA verification, we won't have to rewrite the entire application.

### 1. Proposed project structure

This is the structure I recommend for our CIN & LLPIN Checker.

```
cin-checker/
│
├── public/
│   └── favicon.svg
│
├── src/
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── InputSection.jsx
│   │   ├── SummaryCards.jsx
│   │   ├── ResultsList.jsx
│   │   ├── ResultCard.jsx
│   │   ├── IdentifierDetails.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── validators/
│   │   ├── validateIdentifier.js
│   │   ├── validateCIN.js
│   │   ├── validateLLPIN.js
│   │   └── parseCIN.js
│   │
│   ├── data/
│   │   ├── stateCodes.js
│   │   ├── industryCodes.js
│   │   └── companyTypes.js
│   │
│   ├── utils/
│   │   ├── normalizeInput.js
│   │   ├── processBatch.js
│   │   └── exportResults.js
│   │
│   ├── hooks/
│   │   └── useIdentifierChecker.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── ai-chats/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

Let's understand why each folder exists.

### 2. What each folder will do

### A. `components/` — User interface

This folder contains only React components responsible for displaying the application and handling user interactions.

| **File** | **Responsibility** |
|---|---|
| `Header.jsx` | Application name, logo and navigation |
| `InputSection.jsx` | Text area where users paste CINs and LLPINs |
| `SummaryCards.jsx` | Displays total, valid and invalid counts |
| `ResultsList.jsx` | Displays all processed identifiers |
| `ResultCard.jsx` | Displays the result for one identifier |
| `IdentifierDetails.jsx` | Shows extracted CIN or LLPIN information |
| `EmptyState.jsx` | Displays a helpful message when there are no results |

**Important:** These components should not contain CIN regex patterns, state-code mappings or complicated validation rules.

They should receive data through props and display it.

For example:

`ResultCard.jsx` should receive a result and display whether it is valid or invalid. It should not independently decide whether the CIN is valid.

### B. `validators/` — Core validation logic

**Most important folder**

This is where the actual business logic will live.

| **File** | **Responsibility** |
|---|---|
| `validateIdentifier.js` | Determines whether the input is a CIN or LLPIN and routes it to the correct validator |
| `validateCIN.js` | Checks CIN length, character positions and structural rules |
| `validateLLPIN.js` | Checks LLPIN structure and character pattern |
| `parseCIN.js` | Extracts individual CIN fields such as listing status, NIC code, state, year and company type |

For example, our application should follow this flow:

**User enters identifier**  
**validateIdentifier.js**

Identify CIN or LLPIN

| **CIN** | **LLPIN** |
|---|---|
| `validateCIN.js` | `validateLLPIN.js` |

`parseCIN.js`

**Structured validation result**

Passed to the UI

This separation will make testing much easier. We can test the validators without opening the React application.

### C. `data/` — Reference information

This folder contains lookup information used by the validation engine.

| **File** | **Responsibility** |
|---|---|
| `stateCodes.js` | Maps state and jurisdiction codes to names |
| `industryCodes.js` | Stores supported NIC codes and descriptions |
| `companyTypes.js` | Maps recognised three-letter CIN classification codes to descriptions |

For example, if the CIN contains `MH` , our application can look it up in `stateCodes.js` and display Maharashtra.

We should not put every possible value directly inside the validator.

One important detail: we will only mark a code as recognised when our reference data supports it. An unknown company-type code should be reported as unknown rather than guessed.

### D. `utils/` — Helper functions

These files handle reusable operations that aren't specifically part of validation or UI.

| **File** | **Responsibility** |
|---|---|
| `normalizeInput.js` | Trims spaces and converts identifiers to uppercase |
| `processBatch.js` | Processes multiple identifiers independently |
| `exportResults.js` | Handles downloading or exporting results |

For example, if the user enters:

```
l17110mh1973plc019786

AAA-1234

invalid123
```

`normalizeInput.js` prepares the values, while `processBatch.js` handles each entry separately.

### E. `hooks/` — React state management

| **File** | **Responsibility** |
|---|---|
| `useIdentifierChecker.js` | Manages entered identifiers, validation results, loading state and clearing results |

This keeps `App.jsx` clean.

Instead of writing all state-management logic inside the main component, we can call this custom hook and use its returned values.

### 3. What happens when the user clicks Check?

The overall application flow will look like this:

1**User enters multiple identifiers**  
InputSection collects the text.

2**Input is prepared**  
`normalizeInput.js` trims spaces and standardises the input.

3**Batch processing begins**  
`processBatch.js` separates and processes each line.

4**Correct validator is called**  
`validateIdentifier.js` routes each value to the CIN or LLPIN validator.

5**Validation and extraction**  
The validator checks the structure, and `parseCIN.js` extracts the CIN fields when appropriate.

6**Results are displayed**  
`ResultsList.jsx` and `ResultCard.jsx` display the individual results.

### 4. How we will make validation testable

I want to follow one important principle:

#### Validation functions should accept input and return results. They should not depend on

**React components.**

For example, our CIN validator will eventually return a consistent result structure similar to this:

```
{
  identifier: "L17110MH1973PLC019786",
  type: "CIN",
  formatValid: true,
  errors: [],
  details: {
    listingStatus: "Listed",
    industryCode: "17110",
    state: "Maharashtra",
    year: "1973",
    companyTypeCode: "PLC",
    registrationNumber: "019786"
  }
}
```

This is an illustrative result structure, not an implementation yet.

We can test cases such as:

Correctly structured CIN.  
CIN with incorrect length.  
Invalid listing character.  
Unknown state code.  
Non-numeric incorporation year.  
Unknown classification code.  
Correctly structured LLPIN.  
Invalid LLPIN.  
Empty input and duplicate identifiers.

We'll also distinguish between **format validity** , **recognised reference codes** and **actual MCA registration verification** . These are not the same thing.

### 5. Which files should we build first?

I recommend building in this order:

| **Order** | **Files** | **Purpose** |
|---|---|---|
| 1 | `normalizeInput.js` | Prepare input |
| 2 | `stateCodes.js` , `companyTypes.js` , `industryCodes.js` | Establish reference data |
| 3 | `validateCIN.js` , `validateLLPIN.js` | Build individual validators |
| 4 | `parseCIN.js` | Extract CIN information |
| 5 | `validateIdentifier.js` | Connect validators |
| 6 | `processBatch.js` | Support multiple entries |
| 7 | React components | Build the interface |
| 8 | `useIdentifierChecker.js` and `App.jsx` | Connect application logic |
| 9 | `exportResults.js` | Add export functionality |

We can test the validation functions at each stage instead of waiting until the entire website is finished.

### 6. A few architectural decisions

These are the decisions I'd stick to throughout the project:

1. **No backend for now.** Everything runs in the browser.

2. **No validation logic inside JSX.** Keep it in `validators/` .

3. **No hardcoded lookup tables inside functions.** Keep reference data separate.

4. **One identifier should not affect another.** A batch can contain both valid and invalid entries.

5. **Clear error messages.** Explain exactly which part is incorrect.

6. **Don't claim MCA verification.** Our initial version checks structure and supported reference codes.

**One small suggestion:** We'll add automated tests for the validator functions using Vitest later. It works naturally with Vite and will help demonstrate that the validation logic has been tested independently.

This is the structure I'd use for the project. We don't need to create all these files immediately; we'll create them as we implement each part.

---

## You

Let's start building it now. Give me the commands to create the React Vite project and install whatever dependencies are actually needed.  
I am using windows and VS Code so give commands accordingly. Don't add unnecessary libraries.

---

## ChatGPT

Great. We'll keep the setup minimal: **React + Vite + JavaScript** . No Tailwind, no UI libraries, no backend and no unnecessary dependencies for now.

### Step 1: Open the VS Code terminal

1. Open VS Code.

2. Open the folder where you want to create the project.

3. Select **Terminal → New Terminal** .

4. Make sure the terminal is PowerShell.

### Step 2: Create the React + Vite project

Run:

```
npm create vite@latest cin-checker -- --template react
```

If it asks to install `create-vite` , enter `y` .

### Step 3: Enter the project folder

```
cd cin-checker
```

### Step 4: Install dependencies

```
npm install
```

That's all we need right now.

Vite already gives us React, React DOM and the development/build tools.

### Step 5: Start the development server

```
npm run dev
```

You should see something similar to:

```
VITE ready

Local: http://localhost:5173/
```

Open that URL in your browser.

**Setup complete**

### Step 6: Check the project structure

Your initial project should look something like this:

```
cin-checker/
│
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

### Step 7: Create our project folders

Stop the development server temporarily using `Ctrl + C` .

Run this PowerShell command:

```
New-Item -ItemType Directory -Force src/components, src/validators, src/data,
src/utils, src/hooks, ai-chats
```

This creates all our planned folders.

### Dependencies we're using

| **Package** | **Why** |
|---|---|
| React | Build the UI |
| React DOM | Render React in the browser |
| Vite | Development server and build tool |

No additional packages are required yet. We'll add Vitest later when we start writing automated validation tests.

**Your next step:** Run these commands and tell me whether the Vite starter page opens successfully at `localhost:5173` . Then we'll start implementing the input-normalisation and validation modules, one file at a time.

---

## You

Project is created and running.  
Now help me create the folder structure we discussed. Give me the exact folders and files and tell me where to create them. I don't want to get confused later.

---

## ChatGPT

Perfect! Now let's create the complete folder structure inside your existing `cin-checker` project.

We'll use **VS Code Explorer + PowerShell** so you know exactly where everything belongs.

### 1. First, stop the development server

In the VS Code terminal, press:

```
Ctrl + C
```

Make sure your terminal is currently inside the `cin-checker` folder.

You can check using:

```
pwd
```

It should show something ending in:

```
\cin-checker
```

### 2. Create the folders

Copy and run this command in PowerShell:

```
New-Item -ItemType Directory -Force `
src/components, `
src/validators, `
src/data, `
src/utils, `
src/hooks, `
ai-chats
```

This creates all six folders in the correct locations.

### 3. Create the files

Now run:

```
New-Item -ItemType File -Force `
src/components/Header.jsx, `
src/components/InputSection.jsx, `
src/components/SummaryCards.jsx, `
src/components/ResultsList.jsx, `
src/components/ResultCard.jsx, `
src/components/IdentifierDetails.jsx, `
src/components/EmptyState.jsx, `
src/validators/validateIdentifier.js, `
src/validators/validateCIN.js, `
src/validators/validateLLPIN.js, `
src/validators/parseCIN.js, `
src/data/stateCodes.js, `
src/data/industryCodes.js, `
src/data/companyTypes.js, `
src/utils/normalizeInput.js, `
src/utils/processBatch.js, `
src/utils/exportResults.js, `
src/hooks/useIdentifierChecker.js
```

These files will be empty for now. That's intentional. We will implement them one by one.

### 4. Your final folder structure

Open the Explorer panel in VS Code (`Ctrl + Shift + E` ).

Your project should now look like this:

**cin-checker/**

public/

ai-chats/

src/  
**components/**

Header.jsx

InputSection.jsx

SummaryCards.jsx

ResultsList.jsx

ResultCard.jsx

IdentifierDetails.jsx

EmptyState.jsx

**validators/**

validateIdentifier.js

validateCIN.js

validateLLPIN.js

parseCIN.js

**data/**

stateCodes.js

industryCodes.js

companyTypes.js

**utils/**

normalizeInput.js

processBatch.js

exportResults.js

**hooks/**

useIdentifierChecker.js

App.jsx

main.jsx

index.css

index.html  
package.json

vite.config.js

README.md

Your existing Vite files such as `App.css` , `index.css` , `main.jsx` and `vite.config.js` should remain in place. We will decide later whether to remove or replace the starter CSS.

### 5. Important: Don't start coding all files yet

We'll implement them in a logical order:

1. `normalizeInput.js`

2. Reference data files

3. CIN and LLPIN validators

4. CIN parser

5. Identifier router

6. Batch processing

7. React UI components

8. Main application integration

This will help us test the logic before connecting it to the interface.

#### For now, just confirm that all folders and empty files have been created successfully.

---

## You

Let's implement the main CIN validation now.  
It should check 21 characters, identify the different sections and validate whether the characters are in the correct positions. Also it should not just say invalid. I want proper reasons like wrong length, invalid listing status, incorrect state code, invalid incorporation year etc.  
Keep the code readable. Explain the logic with examples.

---

## ChatGPT

Let's implement the CIN validator first. We'll keep it independent of React so we can test it separately later.

We'll work with two files:

1. `src/data/stateCodes.js` — recognised state and jurisdiction codes.

2. `src/validators/validateCIN.js` — checks the CIN structure, validates each section and returns detailed error messages.

Our validator will not just return `true` or `false` . It will explain which part failed and extract the CIN sections.

### 1. Understand the CIN structure

A CIN contains exactly **21 characters** .

Example:

```
L17110MH1973PLC019786
```

| **Positions** | **Length** | **Field** | **Expected format** |
|---|---|---|---|
| 1 | 1 | Listing status | L or U |
| 2–6 | 5 | Industry code | 5 digits |
| 7–8 | 2 | State code | 2 uppercase letters |
| 9–12 | 4 | Incorporation year | 4 digits |
| 13–15 | 3 | Company type code | 3 uppercase letters |
| 16–21 | 6 | Registration number | 6 digits |

We will use JavaScript's `slice()` method to extract these sections.

### 2. Create `stateCodes.js`

Go to:

`src` → `data` → `stateCodes.js`

Paste this code:

```
// Recognised CIN state and jurisdiction codes.
// Includes selected legacy codes for older registrations.

export const stateCodes = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Orissa (legacy name)",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal"
};
```

These are reference values for our initial validator, including some historical codes. We'll treat this as a maintained lookup list, not a guarantee that it covers every historical MCA jurisdiction variation.

### 3. Create `validateCIN.js`

Go to:

`src` → `validators` → `validateCIN.js`

Paste this code:

```
import { stateCodes } from "../data/stateCodes";

// Validate a CIN and extract its individual sections.
export function validateCIN(input) {
  const cin = input.trim().toUpperCase();

  const errors = [];

  // Step 1: Check the total length.
  if (cin.length !== 21) {
    return {
      identifier: cin,
      type: "CIN",
      formatValid: false,
      errors: [
        {
          field: "Length",
          message: `CIN must contain exactly 21 characters. Received
${cin.length}.`
        }
      ],
      details: null
    };
  }

  // Step 2: Extract each section using its position.
  const details = {
    listingStatusCode: cin[0],
    industryCode: cin.slice(1, 6),
    stateCode: cin.slice(6, 8),
    incorporationYear: cin.slice(8, 12),
    companyTypeCode: cin.slice(12, 15),
    registrationNumber: cin.slice(15, 21)
  };

  // Step 3: Validate listing status.
  if (!["L", "U"].includes(details.listingStatusCode)) {
    errors.push({
      field: "Listing status",
      message: "Invalid listing status. The first character must be L or U."
    });
  }

  // Step 4: Validate industry code.
  if (!/^\d{5}$/.test(details.industryCode)) {
    errors.push({
      field: "Industry code",
      message: "Industry code must contain exactly 5 digits."
    });
  }

  // Step 5: Validate state code.
  if (!/^[A-Z]{2}$/.test(details.stateCode)) {
    errors.push({
      field: "State code",
      message: "State code must contain exactly 2 uppercase letters."
    });
  } else if (!stateCodes[details.stateCode]) {
    errors.push({
      field: "State code",
      message: `Unrecognised state code: ${details.stateCode}.`
    });
  }

  // Step 6: Validate incorporation year.
  if (!/^\d{4}$/.test(details.incorporationYear)) {
    errors.push({
      field: "Incorporation year",
      message: "Incorporation year must contain exactly 4 digits."
    });
  } else {
    const year = Number(details.incorporationYear);
    const currentYear = new Date().getFullYear();

    if (year === 0) {
      errors.push({
        field: "Incorporation year",
        message: "Incorporation year cannot be 0000."
      });
    } else if (year > currentYear) {
      errors.push({
        field: "Incorporation year",
        message: `Incorporation year cannot be in the future (${year}).`
      });
    }
  }

  // Step 7: Validate company type code.
  if (!/^[A-Z]{3}$/.test(details.companyTypeCode)) {
    errors.push({
      field: "Company type",
      message: "Company type code must contain exactly 3 uppercase letters."
    });
  }

  // Step 8: Validate registration number.
  if (!/^\d{6}$/.test(details.registrationNumber)) {
    errors.push({
      field: "Registration number",
      message: "Registration number must contain exactly 6 digits."
    });
  }

  // Step 9: Add readable descriptions.
  details.listingStatus =
    details.listingStatusCode === "L"
      ? "Listed"
      : details.listingStatusCode === "U"
        ? "Unlisted"
        : "Unknown";

  details.state = stateCodes[details.stateCode] || "Unknown";

  // Step 10: Return the complete result.
  return {
    identifier: cin,
    type: "CIN",
    formatValid: errors.length === 0,
    errors,
    details
  };
}
```

### 4. How the validation works

Let's understand the important parts.

#### A. Extracting the sections

```
const details = {
  listingStatusCode: cin[0],
  industryCode: cin.slice(1, 6),
  stateCode: cin.slice(6, 8),
  incorporationYear: cin.slice(8, 12),
  companyTypeCode: cin.slice(12, 15),
  registrationNumber: cin.slice(15, 21)
};
```

JavaScript indexing starts at zero.

For example, `cin[0]` gets the first character, while `cin.slice(1, 6)` gets characters at positions 2–6.

#### B. Checking the character patterns

We use regular expressions:

| **Code** | **What it checks** |
|---|---|
| `/^\d{5}$/` | Exactly five digits |
| `/^[A-Z]{2}$/` | Exactly two uppercase letters |
| `/^\d{4}$/` | Exactly four digits |
| `/^[A-Z]{3}$/` | Exactly three uppercase letters |
| `/^\d{6}$/` | Exactly six digits |

#### C. Checking the state code

```
if (!stateCodes[details.stateCode]) {
  errors.push({
    field: "State code",
    message: `Unrecognised state code: ${details.stateCode}.`
  });
}
```

This checks whether the extracted state code exists in our reference data.

For example:

`MH` → Maharashtra.  
`KA` → Karnataka.  
`ZZ` → Unrecognised state code.

#### D. Checking the year

We check that the year contains four digits, isn't `0000` , and isn't in the future.

We deliberately don't impose an arbitrary minimum incorporation year.

### 5. Let's understand the expected results

Using our example CIN:

```
L17110MH1973PLC019786
```

| **Extracted information** | **Format valid** |
|---|---|
| **Field** | **Extracted value** |
| Listing status | L — Listed |
| Industry code | 17110 |
| State | MH — Maharashtra |
| Year | 1973 |
| Company type code | PLC |
| Registration number | 019786 |

Format validation example only; this does not confirm MCA registration or current listing status.

Here are some other test cases:

| **Input** | **Expected result** |
|---|---|
| `L17110MH1973PLC019786` | Valid format |
| `L17110MH1973PLC01978` | Wrong length |
| `X17110MH1973PLC019786` | Invalid listing status |
| `L17110ZZ1973PLC019786` | Unrecognised state |
| `L17110MH2099PLC019786` | Future incorporation year |
| `L17110MH1973PL1019786` | Invalid company type characters |

### 6. Test the validator without building the UI

You can test it directly from the VS Code PowerShell terminal.

Make sure you are in your project directory and run:

```
node --input-type=module -e
"import('./src/validators/validateCIN.js').then(({validateCIN}) =>
console.log(JSON.stringify(validateCIN('L17110MH1973PLC019786'), null, 2)))"
```

You should see the extracted details and:

```
{
  "type": "CIN",
  "formatValid": true,
  "errors": []
}
```

The complete output will also include the identifier and details.

### 7. Important limitations of this first version

Our validator currently checks:

CIN length.  
Character positions.  
Listing status.  
Numeric industry-code format.  
Recognised state-code lookup.  
Incorporation year.  
Company-type character format.  
Registration-number format.

It does **not yet** establish whether:

The five-digit industry code is an actual recognised NIC code.  
The three-letter company type is a recognised classification.  
The registration number exists in MCA records.  
The company is currently listed or active.

We'll add the relevant reference-data checks separately.

**Next step:** Once you've added both files and run the example command, share the output or any error you get. Then we'll improve the validator and add independent tests before connecting it to React.

---

## You

Now LLPIN.  
Don't mix its logic with CIN because both are different formats. Create a separate validator for LLPIN.  
Also handle spaces and lowercase input properly. But dont accidentally accept random strings just because they have the correct length.

---

## ChatGPT

Exactly. We'll keep LLPIN validation completely separate from CIN validation.

We'll create only one file:

```
 src/validators/validateLLPIN.js
```

Our LLPIN validator will check the actual character pattern, not just the length.

### 1. Understand the LLPIN format

A commonly used domestic Indian LLPIN format is:

```
AAA-1234
```

| **Position** | **Expected** | **Example** |
|---|---|---|
| 1–3 | Uppercase letters | ABC |
| 4 | Hyphen (`-` ) | - |
| 5–8 | Digits | 1234 |

That means:

Exactly 8 characters including the hyphen.  
First 3 characters must be letters.  
Fourth character must be a hyphen.  
Last 4 characters must be digits.

### 2. Create `validateLLPIN.js`

Open:

`src` → `validators` → `validateLLPIN.js`

Paste this code:

```
// Validate the format of an Indian domestic LLPIN.

export function validateLLPIN(input) {
  // Remove surrounding spaces and convert to uppercase.
  const llpin = input.trim().toUpperCase();

  const errors = [];

  // Step 1: Check whether the input is empty.
  if (!llpin) {
    return {
      identifier: llpin,
      type: "LLPIN",
      formatValid: false,
      errors: [
        {
          field: "Input",
          message: "LLPIN cannot be empty."
        }
      ],
      details: null
    };
  }

  // Step 2: Check total length.
  if (llpin.length !== 8) {
    return {
      identifier: llpin,
      type: "LLPIN",
      formatValid: false,
      errors: [
        {
          field: "Length",
          message: `LLPIN must contain exactly 8 characters, including the hyphen.
Received ${llpin.length}.`
        }
      ],
      details: null
    };
  }

  // Step 3: Extract individual sections.
  const details = {
    prefix: llpin.slice(0, 3),
    separator: llpin[3],
    registrationNumber: llpin.slice(4, 8)
  };

  // Step 4: Validate the first three characters.
  if (!/^[A-Z]{3}$/.test(details.prefix)) {
    errors.push({
      field: "Prefix",
      message: "The first 3 characters must contain only letters (A-Z)."
    });
  }

  // Step 5: Validate the hyphen.
  if (details.separator !== "-") {
    errors.push({
      field: "Separator",
      message: "The fourth character must be a hyphen (-)."
    });
  }

  // Step 6: Validate the last four characters.
  if (!/^\d{4}$/.test(details.registrationNumber)) {
    errors.push({
      field: "Registration number",
      message: "The last 4 characters must contain only digits (0-9)."
    });
  }

  // Step 7: Return the result.
  return {
    identifier: llpin,
    type: "LLPIN",
    formatValid: errors.length === 0,
    errors,
    details
  };
}
```

### 3. How spaces and lowercase input are handled

This line is important:

```
const llpin = input.trim().toUpperCase();
```

It handles:

| **User input** | **Normalised value** |
|---|---|
| `abc-1234` | `ABC-1234` |
| `ABC-1234` | `ABC-1234` |
| `xyz-0001` | `XYZ-0001` |

But we are only removing spaces at the beginning and end.

We are **not** removing spaces from the middle.

For example:

```
ABC -1234
```

will remain invalid because the fourth character is a space, not a hyphen.

This is intentional. We don't want to silently change an incorrectly formatted identifier into something that appears valid.

### 4. Test different LLPIN inputs

Here are the cases we should test:

| **Input** | **Expected result** | **Reason** |
|---|---|---|
| `ABC-1234` | **Valid format** | Correct structure |
| `abc-1234` | **Valid format** | Lowercase normalised |
| `ABC-1234` | **Valid format** | Outer spaces removed |
| `AB1234` | **Invalid** | Wrong length |
| `ABC1234` | **Invalid** | Missing hyphen |
| `123-ABCD` | **Invalid** | Wrong character positions |
| `AB1-1234` | **Invalid** | Prefix must contain letters |
| `ABC-12A4` | **Invalid** | Registration section must contain digits |
| `ABC -1234` | **Invalid** | Space in wrong position |
| `ABCDEFGH` | **Invalid** | Incorrect structure |

Remember: even `ABC-1234` is only a **format-valid example** , not confirmation that an actual LLP exists with that LLPIN.

### 5. Test it in PowerShell

Run this from your project folder:

```
node --input-type=module -e
"import('./src/validators/validateLLPIN.js').then(({validateLLPIN}) => {
console.log('Valid:', validateLLPIN('ABC-1234')); console.log('Lowercase:',
validateLLPIN('abc-1234')); console.log('Invalid:', validateLLPIN('ABC1234')); })"
```

You should see the first two return `formatValid: true` and the third return `formatValid:` `false` .

### What's completed so far?

| **CIN validator** | **Created** |
|---|---|

`src/validators/validateCIN.js`

| **LLPIN validator** | **Created** |
|---|---|

`src/validators/validateLLPIN.js`

| **State reference data** | **Created** |
|---|---|

`src/data/stateCodes.js`

Next, we'll create `validateIdentifier.js` , which will identify the input and route it to the correct validator without mixing their validation rules.
