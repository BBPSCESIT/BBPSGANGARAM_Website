import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import parse from "html-react-parser";
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";
import assessmentPolicyBanner from "../../../assets/images/assessmentPolicyBanner.webp";
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import "./BalVatikaAdmissions.css";

const BalVatikaAdmissions = () => {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const res = await getAllData("admissions");
        if (res?.data?.length > 0) {
          setPageData(res.data[0]);
        }
      } catch (error) {
        console.error("Admissions API Error:", error);
      }
    };
    fetchPageData();
  }, []);

  return (
    <>
      <InnerPageBanner
        pageBannerImg={
          pageData?.field_upload_banner_image_admiss
            ? `${constants.Image_BASE_URL}${pageData.field_upload_banner_image_admiss}`
            : assessmentPolicyBanner
        }
        pageTitle={pageData?.title ? parse(pageData.title) : "Admissions"}
      />
      <div className="bv-admissions-page">
      <Helmet>
        <title>Pre-School / Bal Vatika-1 Admission 2027-28 | BBPS Gangaram</title>
      </Helmet>

      <div className="container">
        <header className="hero">
          <span className="badge">Admissions Open · 2027-28</span>
          <h1>Pre-School / Bal Vatika-1 Admission 2027-28</h1>
          <p>
            At Bal Bharati Public School, Gangaram, admissions are conducted through a
            transparent, fair, and well-defined process guided by the Directorate of
            Education (DoE), Government of NCT of Delhi.
          </p>
         
        </header>

        {/* <div className="facts">
          <div className="fact">
            <b>240</b>
            <span>Total seats</span>
          </div>
          <div className="fact">
            <b>1–28 Dec</b>
            <span>Online registration 2026</span>
          </div>
          <div className="fact">
            <b>01.04.2023 – 31.03.2024</b>
            <span>Date of birth range</span>
          </div>
        </div> */}

        <div  className="prospectus ">
          <span>SCHOOL PROSPECTUS</span>
          <a href="https://apibbpsgr.balbharati.org/sites/default/files/2026-12/SCHOOL%20PROSPECTUS%202027-28%20%20%282%29_compressed.pdf">Click here to view the Prospectus</a>
        </div>

        <div className="layout">
          <main>
            <section className="card">
              <h2>Admission Criteria</h2>
              <p className="sub-title">
                For Pre-School / Bal Vatika-1 Registration – 2027-28
              </p>
              <p className="lead">
                Points will be allocated to the applicants based on the following
                criteria:
              </p>
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Criteria</th>
                    <th className="n">Points</th>
                    <th className="n">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1.1</td>
                    <td>
                      <b>Neighbourhood Distance</b>
                    </td>
                    <td></td>
                    <td className="n">50</td>
                  </tr>
                  <tr className="sub">
                    <td>a</td>
                    <td>0–8 Km (Area A)</td>
                    <td className="n">50</td>
                    <td></td>
                  </tr>
                  <tr className="sub">
                    <td>b</td>
                    <td>&gt;8 Km (Area B)</td>
                    <td className="n">30</td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>1.2</td>
                    <td>Existing Parents (siblings)</td>
                    <td className="n">20</td>
                    <td className="n">20</td>
                  </tr>
                  <tr>
                    <td>1.3</td>
                    <td>Alumnus of BBPS Gangaram</td>
                    <td className="n">10</td>
                    <td className="n">10</td>
                  </tr>
                  <tr>
                    <td>1.4</td>
                    <td>First Born Child</td>
                    <td className="n">20</td>
                    <td className="n">20</td>
                  </tr>
                  <tr className="total">
                    <th colSpan="3">Total points</th>
                    <th className="n">100</th>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className="card">
              <h2>Allotment of Seats</h2>
              <p className="lead">
                <b>Total No. of Seats: 368</b>
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Type of Seat</th>
                    <th className="n">Allocation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>A</td>
                    <td>EWS/ DG</td>
                    <td className="n">25%</td>
                  </tr>
                  <tr>
                    <td>B</td>
                    <td>Staff Ward</td>
                    <td className="n">5%</td>
                  </tr>
                  <tr>
                    <td>C</td>
                    <td>Management Quota</td>
                    <td className="n">20%</td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li>
                  Except for EWS/ DG, Staff Ward, and Management discretion seats,
                  balance seats shall be allotted equally between boys and girls.
                </li>
                <li>
                  Any unfilled seats under Category B (Staff Ward) shall be
                  transferred to the general category.
                </li>
                <li>
                  A sum of Rs. 25/- is to be paid online as registration fee. Only
                  online payments will be accepted.
                </li>
                <li>
                  There will be no interaction with parent/child. No prospectus will
                  be sold.
                </li>
                <li>
                  The school prospectus is available on the school website{" "}
                  <b>(bbpsgr.balbharati.org)</b>.
                </li>
                <li>
                  There will be no weightage for parents’ educational qualification,
                  occupation, or financial status.
                </li>
                <li>
                  To claim Alumni points, either parent must possess an Active Alumni
                  ID. Parents holding Basic Alumni ID or those without an Alumni ID
                  must register at:{" "}
                  <b>
                    <a
                      href="https://bbpsgr.balbharati.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#067a78" }}
                    >
                      https://bbpsgr.balbharati.org/
                    </a>
                  </b>{" "}
                  and click on the <b>&ldquo;Join Alumni Network&rdquo;</b> tab to
                  fill in the registration form.
                </li>
                <li>
                  Queries of parents with respect to the first list, if any, will be
                  resolved from 6 – 12 Feb 2027.
                </li>
                <li>
                  The admission process will be over in all respects by 12.03.2027
                  (Friday).
                </li>
                <li>
                  <b>
                    * For admission to EWS and Disadvantaged Categories, rules framed
                    by DOE will be followed.
                  </b>
                </li>
              </ul>
            </section>

            <section className="card">
              <h2>Admission Schedule</h2>
              <p className="lead">
                <b>
                  <u>Age Criteria:</u>
                </b>{" "}
                Children born between <b>01.04.2023</b> and <b>31.03.2024</b> will
                be eligible for admission to Pre-School.
              </p>
              <ul className="timeline">
                <li>
                  <a href="https://bbpsconnect.org/admission/#/selectsession?school=5" target="_blank" rel="noopener noreferrer">Online Registration</a>
                  <b>01.12.2026 to 28.12.2026</b>
                </li>
                <li>
                  <span>Last date of receipt of forms</span>
                  <b>28.12.2026 (Monday)</b>
                </li>
                 <li>
                  <span>Upload of Details(open seats)</span>
                  <b>04 Jan 2027</b>
                </li>
                <li>
                  
                  <span>
                    Resolution of queries of parents (by Email:{" "}
                    <a
                      href="mailto:psadmission@gr.balbharati.org"
                      style={{ color: "#067a78", fontWeight: 600 }}
                    >
                      psadmission@gr.balbharati.org
                    </a>
                    )
                  </span>
                  <b>5 – 11 Jan 2027</b>
                </li>
                <li>
                  <span>Draw of lots</span>
                  <b>16 Jan 2027</b>
                </li>
                
                <li>
                  <span>First List &amp; Waiting List 1</span>
                  <b>20.01.2027 (Wednesday) at 2:00 p.m.</b>
                </li>
                <li>
                  <span>Queries of parents with respect to the first list (if any)</span>
                  <b>6 – 12 Feb 2027</b>
                </li>
                <li>
                  <span>Second List &amp; Waiting List 2 (if any)</span>
                  <b>05.02.2027 (Friday)</b>
                </li>
                <li>
                  <span>Closure of admission process</span>
                  <b>12.03.2027 (Friday)</b>
                </li>
              </ul>
            </section>

            <section className="card">
              <h2>General Instructions</h2>
              <p className="sub-title">
                Session 2027-28 – Registration for Balvatika - I
              </p>
              <p className="lead">
                <b>Eligibility Criteria:</b> The age of the child as on 31.03.2027
                should be between 3–4 years i.e., born between{" "}
                <b>01.04.2023 to 31.03.2024</b>.
              </p>
              <ol className="inst">
                <li>
                  The admission criteria will be put up on the school website and sent
                  to the DOE before the commencement of the process.
                </li>
                <li>
                  The registration/receipt of forms for Balvatika - I class is
                  available online only. No hard copies are available.
                </li>
                <li>
                  The registration can be done from{" "}
                  <b>Tuesday, 01.12.2026, to Monday, 28.12.2026 (both days inclusive)</b>.
                </li>
                <li>
                  Registration can be done online at{" "}
                  <a
                    href="https://bbpsgr.balbharati.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#067a78", fontWeight: 600 }}
                  >
                    bbpsgr.balbharati.org
                  </a>
                  .
                </li>
                <li>
                  All the fields marked with * are mandatory and need to be filled out
                  positively.
                </li>
                <li>
                  Kindly fill in the social category (General/ SC/ ST/ OBC) carefully
                  in the form.
                </li>
                <li>
                  Kindly fill in the category (First Born/Alumni/Sibling/Alumni &amp;
                  Sibling/Staff) carefully in the form.
                </li>
                <li>
                  After completing the online registration, applicants are required to
                  download and print a hard copy of the generated registration form
                  for their own future reference.
                </li>
                <li>
                  Only one valid registration form per child will be accepted.
                  Submission of multiple registration forms for the same child may
                  lead to rejection.
                </li>
                <li>
                  No changes can be made to the registration form once it has been
                  submitted online. In case of an error in the submitted form, parents
                  must follow the procedure given below:
                  <ol type="i">
                    <li>
                      Fill in a fresh registration form and pay the registration fee
                      again.
                    </li>
                    <li>
                      Submit a hard copy of the corrected registration form, along with
                      the previous registration number, at the school reception desk
                      for cancellation of the earlier registration.
                    </li>
                  </ol>
                </li>
                <li>
                  <b>
                    The last date of submission of the application form is 28.12.2026
                    (Monday).
                  </b>
                </li>
                <li>
                  First list of provisionally selected students will be displayed at
                  Pusa Road and Ganga Ram School campus as well as on the school
                  website <b>bbpsgr.balbharati.org</b> on{" "}
                  <b>20.01.2027 (Wednesday) at 2:00 p.m.</b>
                </li>
                <li>
                  Queries of parents with respect to the first list, if any, will be
                  resolved from 6 – 12 Feb 2027.
                </li>
                <li>
                  Second List of candidates (if any) will be displayed on 05.02.2027
                  (Friday).
                </li>
                <li>
                  <b>Registration Fee:</b> A sum of Rs. 25/- is to be paid online as
                  registration fee. Only online payments will be accepted.
                </li>
                <li>
                  Fees for the current session (2026–2027) can be viewed under the
                  “Beyond Academics” tab on the school website (bbpsgr.balbharati.org).
                  For the 2027–2028 session, the fee structure is yet to be decided.
                </li>
                <li>
                  In the case of first-born twins, both children will be eligible to
                  claim points under the First-Born criterion.
                </li>
                <li>
                  <b>For Sibling (Existing Parents)</b> – Elder child of the parent
                  should be studying in BBPS GRH Marg / Pusa Road Campus.
                </li>
                <li>
                  <b>Alumni Category:</b> To claim Alumni points, either parent must
                  possess an Active Alumni ID. Parents holding Basic Alumni ID or
                  those without an Alumni ID must register at:{" "}
                  <a
                    href="https://bbpsgr.balbharati.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#067a78", fontWeight: 600 }}
                  >
                    https://bbpsgr.balbharati.org/
                  </a>{" "}
                  and click on the &ldquo;Join Alumni Network&rdquo; tab to fill in
                  the registration form.
                  <br />
                  <b>For Alumni benefit –</b>
                  <ol type="i">
                    <li>
                      Either of the parents should hold a CBSE Class X pass-out
                      certificate from BBPS-GR, with a minimum of 5 years of study in
                      the school. <b>OR</b>
                    </li>
                    <li>
                      Either of the parents should hold a CBSE Class XII pass-out
                      certificate from BBPS-GR, with a minimum of 5 years of study in
                      the school.
                    </li>
                  </ol>
                </li>
                <li>
                  Except for EWS/ DG, Staff Ward, and Management discretion seats,
                  balance seats shall be allotted equally between boys and girls.
                </li>
                <li>
                  Any unfilled seats under Category B (Staff Ward) shall be
                  transferred to the general category.
                </li>
                <li>There will be no interaction with parent/child.</li>
                <li>
                  The school prospectus is available on the school website (
                  <b>bbpsgr.balbharati.org</b>).
                </li>
                <li>
                  There will be no weightage for parents’ educational qualification,
                  occupation, or financial status.
                </li>
                <li>
                  The admission process will be over in all respects by 12.03.2027
                  (Friday).
                </li>
              </ol>
              <div className="note">
                <b>Important Note:</b> DO NOT refresh the page while making an
                ONLINE payment. Please do not press the back arrow on the address
                bar.
              </div>
              <div className="apply">
                <p className="lead" style={{ marginBottom: "8px" }}>
                  Online Link for PS / BV-1 Admission (2027-28)
                </p>
                <a className="btn" href="https://bbpsconnect.org/admission/#/selectsession?school=5" target="_blank" rel="noopener noreferrer">
                  Click here to apply
                </a>
              </div>
            </section>

            <div className="quote">
              “Bal Bharati: Where Every Step Is a Leap Towards Excellence.”
            </div>
            <div className="notice">
              <b>Notice:</b> Admissions are subject to eligibility criteria,
              availability of seats, and applicable guidelines issued by the
              Directorate of Education and other competent authorities from time to
              time.
            </div>
          </main>
        </div>
      </div>
    </div>
    </>
  );
};

export default BalVatikaAdmissions;
