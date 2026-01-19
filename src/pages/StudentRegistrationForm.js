import React, { useEffect, useState, useRef } from "react";
// Import Autocomplete and Chip for the single-box multi-select logic
import { Autocomplete, TextField, Chip, Box, Grid, Radio, RadioGroup, FormControlLabel, Checkbox, Button } from "@mui/material";
 

export default function StudentRegistrationForm() {
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [districts, setDistricts] = useState([]);

    const [country, setCountry] = useState("");
    const [state, setState] = useState("");
    const [city, setCity] = useState("");
    const [pincode, setPincode] = useState("");
    const [district, setDistrict] = useState("");

    const [fromType, setFromType] = useState("");
    const [applyAs, setApplyAs] = useState("");
    const [selectedDomains, setSelectedDomains] = useState([]);
    const formRef = useRef(null);

    const domainOptions = [
        "Full Stack", "Cyber Security", "Healthcare",
        "Artificial Intelligence", "Data Science", "Software/IT", "Other"
    ];

    useEffect(() => {
        fetch("https://countriesnow.space/api/v0.1/countries/positions")
            .then(res => res.json())
            .then(data => setCountries(data.data.map(c => c.name)));
    }, []);

    // Pincode Logic: Auto-fills all location fields
    const handlePincodeChange = async (e) => {
        const pin = e.target.value;
        setPincode(pin);

        if (pin.length === 6) {
            try {
                const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
                const result = await response.json();

                if (result[0].Status === "Success") {
                    const postOffice = result[0].PostOffice[0];
                    setCountry("India");
                    setState(postOffice.State);
                    setDistrict(postOffice.District);
                    setCity(postOffice.Block !== "NA" ? postOffice.Block : postOffice.District);
                } else {
                    alert("Invalid Pincode");
                }
            } catch (error) {
                console.error("Error fetching pincode data:", error);
            }
        }
    };

    const handleReset = () => {
        formRef.current.reset();
        setFromType("");
        setApplyAs("");
        setCountry("");
        setState("");
        setDistrict("");
        setCity("");
        setPincode("");
        setSelectedDomains([]);
    };

    return (
        <div className="container my-5 srp-container-main">
            <form ref={formRef} className="srp-form-wrapper">

                <h1 className="text-center text-success srp-main-title" style={{ fontSize: "34px" }}>
                    Student Registration Portal
                </h1>

                {/* 1. Personal Information */}
                <div className="card shadow mb-4 srp-card-personal">
                    <div className="card-header bg-success text-white srp-card-header-personal" style={{ fontSize: "20px" }}>
                        1. Personal Information
                    </div>
                    <div className="card-body srp-card-body-personal">
                        <div className="row mb-3 srp-row-personal-1">
                            <div className="col-md-6 srp-col-fname">
                                <label className="form-label srp-label-fname">First Name</label>
                                <input className="form-control srp-input-fname" />
                            </div>
                            <div className="col-md-6 srp-col-lname">
                                <label className="form-label srp-label-lname">Last Name</label>
                                <input className="form-control srp-input-lname" />
                            </div>
                        </div>

                        <div className="row mb-3 srp-row-personal-2">
                            <div className="col-md-6 srp-col-email">
                                <label className="form-label srp-label-email">Email</label>
                                <input type="email" className="form-control srp-input-email" />
                            </div>
                            <div className="col-md-6 srp-col-mobile">
                                <label className="form-label srp-label-mobile">Mobile Number</label>
                                <input className="form-control srp-input-mobile" placeholder="+91" />
                            </div>
                        </div>

                        <div className="row srp-row-personal-3">
                            <div className="col-md-3 srp-col-dob">
                                <label className="form-label srp-label-dob">Date of Birth</label>
                                <input type="date" className="form-control srp-input-dob" />
                            </div>
                            <div className="col-md-3 srp-col-community">
                                <label className="form-label srp-label-community">Community</label>
                                <select className="form-select srp-select-community">
                                    <option value="">Select Community</option>
                                    <option>OC</option>
                                    <option>BC</option>
                                    <option>MBC</option>
                                    <option>SC / ST</option>
                                </select>
                            </div>
                            <div className="col-md-6 srp-col-gender">
                                <label className="form-label srp-label-gender d-block">Gender</label>
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="radio" name="gender" id="genderMale" value="Male" />
                                    <label className="form-check-label" htmlFor="genderMale">Male</label>
                                </div>
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="radio" name="gender" id="genderFemale" value="Female" />
                                    <label className="form-check-label" htmlFor="genderFemale">Female</label>
                                </div>
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="radio" name="gender" id="genderOthers" value="Others" />
                                    <label className="form-check-label" htmlFor="genderOthers">Others</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Are you from */}
                <div className="card shadow mb-4 srp-card-fromtype">
                    <div className="card-header bg-success text-white srp-card-header-fromtype" style={{ fontSize: "20px" }}>
                        2. Are you from ?
                    </div>
                    <div className="card-body srp-card-body-fromtype">
                        <div className="form-check form-check-inline srp-radio-school">
                            <input className="form-check-input srp-radio-input-school" type="radio" name="fromType" onChange={() => setFromType("school")} />
                            <label className="form-check-label srp-radio-label-school">School</label>
                        </div>
                        <div className="form-check form-check-inline srp-radio-college">
                            <input className="form-check-input srp-radio-input-college" type="radio" name="fromType" onChange={() => setFromType("college")} />
                            <label className="form-check-label srp-radio-label-college">College</label>
                        </div>
                    </div>
                </div>

                {/* 3. Academic Details */}
                {fromType === "school" && (
                    <div className="card shadow mb-4 srp-card-school">
                        <div className="card-header bg-success text-white srp-card-header-school" style={{ fontSize: "20px" }}>
                            3. Academic Details (School)
                        </div>
                        <div className="card-body srp-card-body-school">
                            <div className="row mb-3 srp-row-school-1">
                                <div className="col-md-6 srp-col-school-name">
                                    <label className="form-label srp-label-school-name">School Name</label>
                                    <input className="form-control srp-input-school-name" />
                                </div>
                                <div className="col-md-3 srp-col-school-class">
                                    <label className="form-label srp-label-school-class">Class / Standard</label>
                                    <input className="form-control srp-input-school-class" />
                                </div>
                                <div className="col-md-3 srp-col-school-medium">
                                    <label className="form-label srp-label-school-medium">Medium</label>
                                    <select className="form-select srp-select-school-medium">
                                        <option value="">Select</option>
                                        <option>Tamil</option>
                                        <option>English</option>
                                    </select>
                                </div>
                            </div>
                            <div className="row mb-3 srp-row-school-2">
                                <div className="col-md-4 srp-col-school-board">
                                    <label className="form-label srp-label-school-board">Board</label>
                                    <select className="form-select srp-select-school-board">
                                        <option value="">Select</option>
                                        <option>State Board</option>
                                        <option>CBSE</option>
                                        <option>ICSE</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="col-md-4 srp-col-school-type">
                                    <label className="form-label srp-label-school-type">School Type</label>
                                    <select className="form-select srp-select-school-type">
                                        <option value="">Select</option>
                                        <option>Government</option>
                                        <option>Government Aided</option>
                                        <option>Private</option>
                                    </select>
                                </div>
                                <div className="col-md-4 srp-col-school-udise">
                                    <label className="form-label srp-label-school-udise">UDISE Code</label>
                                    <input className="form-control srp-input-school-udise" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {fromType === "college" && (
                    <div className="card shadow mb-4 srp-card-college">
                        <div className="card-header bg-success text-white srp-card-header-college" style={{ fontSize: "20px" }}>
                            3. Academic Details (College)
                        </div>
                        <div className="card-body srp-card-body-college">
                            <div className="row mb-3 srp-row-college-1">
                                <div className="col-md-6 srp-col-college-name">
                                    <label className="form-label srp-label-college-name">College Name</label>
                                    <input className="form-control srp-input-college-name" />
                                </div>
                                <div className="col-md-3 srp-col-college-degree">
                                    <label className="form-label srp-label-college-degree">Degree</label>
                                    <select className="form-select srp-select-college-degree">
                                        <option value="">Select</option>
                                        <option>Diploma</option>
                                        <option>UG</option>
                                        <option>PG</option>
                                    </select>
                                </div>
                                <div className="col-md-3 srp-col-college-year">
                                    <label className="form-label srp-label-college-year">Year of Study</label>
                                    <select className="form-select srp-select-college-year">
                                        <option value="">Select</option>
                                        <option>1st Year</option>
                                        <option>2nd Year</option>
                                        <option>3rd Year</option>
                                        <option>4th Year</option>
                                    </select>
                                </div>
                            </div>
                            <div className="row srp-row-college-2">
                                <div className="col-md-6 srp-col-college-dept">
                                    <label className="form-label srp-label-college-dept">Department / Branch</label>
                                    <input className="form-control srp-input-college-dept" />
                                </div>
                                <div className="col-md-6 srp-col-college-university">
                                    <label className="form-label srp-label-college-university">University</label>
                                    <input className="form-control srp-input-college-university" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* 4. Parent Details */}
                <div className="card shadow mb-4 srp-card-parent">
                    <div className="card-header bg-success text-white srp-card-header-parent" style={{ fontSize: "20px" }}>
                        4. Parent / Guardian Details
                    </div>
                    <div className="card-body srp-card-body-parent">
                        <div className="row srp-row-parent">
                            <div className="col-md-6 srp-col-parent-name">
                                <label className="form-label srp-label-parent-name">Parent / Guardian Name</label>
                                <input className="form-control srp-input-parent-name" />
                            </div>
                            <div className="col-md-3 srp-col-parent-relation">
                                <label className="form-label srp-label-parent-relation">Relationship</label>
                                <select className="form-select srp-select-parent-relation">
                                    <option value="">Select</option>
                                    <option>Father</option>
                                    <option>Mother</option>
                                    <option>Guardian</option>
                                </select>
                            </div>
                            <div className="col-md-3 srp-col-parent-contact">
                                <label className="form-label srp-label-parent-contact">Contact Number</label>
                                <input className="form-control srp-input-parent-contact" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 5. Location Details (Reordered as requested) */}
                <div className="card shadow mb-4 srp-card-location">
                    <div className="card-header bg-success text-white srp-card-header-location" style={{ fontSize: "20px" }}>
                        5. Location Details
                    </div>
                    <div className="card-body srp-card-body-location">
                        <div className="row mb-3 srp-row-location-1">
                            <div className="col-md-4 srp-col-pincode">
                                <label className="form-label srp-label-pincode">Pincode</label>
                                <input className="form-control srp-input-pincode" value={pincode} onChange={handlePincodeChange} maxLength="6" placeholder="Enter Pincode" />
                            </div>
                            <div className="col-md-4 srp-col-country">
                                <label className="form-label srp-label-country">Country</label>
                                <input className="form-control srp-input-country" value={country} readOnly />
                            </div>
                            <div className="col-md-4 srp-col-state">
                                <label className="form-label srp-label-state">State</label>
                                <input className="form-control srp-input-state" value={state} readOnly />
                            </div>
                        </div>
                        <div className="row srp-row-location-2">
                            <div className="col-md-4 srp-col-district">
                                <label className="form-label srp-label-district">District</label>
                                <input className="form-control srp-input-district" value={district} readOnly />
                            </div>
                            <div className="col-md-4 srp-col-city">
                                <label className="form-label srp-label-city">City</label>
                                <input className="form-control srp-input-city" value={city} readOnly />
                            </div>
                            <div className="col-md-4 srp-col-address">
                                <label className="form-label srp-label-address">Door No./Street</label>
                                <input className="form-control srp-input-address" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 6. Startup Information (Inside-the-box sticky Multi-select) */}
                <div className="card shadow mb-4 srp-card-startup">
                    <div className="card-header bg-success text-white srp-card-header-startup" style={{ fontSize: "20px" }}>
                        6. Startup Information
                    </div>
                    <div className="card-body srp-card-body-startup">
                        <div className="form-check form-check-inline srp-radio-individual">
                            <input className="form-check-input srp-radio-input-individual" type="radio" name="applyAs" onChange={() => setApplyAs("individual")} />
                            <label className="form-check-label srp-radio-label-individual">Individual</label>
                        </div>
                        <div className="form-check form-check-inline srp-radio-team">
                            <input className="form-check-input srp-radio-input-team" type="radio" name="applyAs" onChange={() => setApplyAs("team")} />
                            <label className="form-check-label srp-radio-label-team">Team</label>
                        </div>

                        <div className="row mt-3">
                            <div className="col-md-6">
                                <label className="form-label">Startup / Idea Name</label>
                                <input className="form-control srp-input-startup-name" />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Domain (Max 3)</label>
                                <Autocomplete
                                    multiple
                                    disableCloseOnSelect
                                    options={domainOptions}
                                    value={selectedDomains}
                                    onChange={(event, newValue) => { if (newValue.length <= 3) setSelectedDomains(newValue); }}
                                    renderTags={(value, getTagProps) =>
                                        value.map((option, index) => (
                                            <Chip variant="filled" label={option} size="small" color="success" {...getTagProps({ index })} />
                                        ))
                                    }
                                    renderInput={(params) => <TextField {...params} size="small" placeholder="Select up to 3 domains" />}
                                    sx={{ bgcolor: "white", "& .MuiOutlinedInput-root": { borderRadius: "0.375rem" } }}
                                />
                            </div>
                        </div>
                        <textarea className="form-control mt-3 srp-textarea-idea" placeholder="Describe your idea" rows="3"></textarea>
                    </div>
                </div>

                {/* 7. Team Details */}
                {applyAs === "team" && (
                    <div className="card shadow mb-4 srp-card-team">
                        <div className="card-header bg-success text-white srp-card-header-team" style={{ fontSize: "20px" }}>
                            7. Team Details
                        </div>
                        <div className="card-body srp-card-body-team">
                            <div className="row">
                                <div className="col-md-4">
                                    <label className="form-label">Team leader name</label>
                                    <input className="form-control srp-input-team-leader" placeholder="Enter name" />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">Team members</label>
                                    <input className="form-control srp-input-team-members" placeholder="Enter members name" />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">Team leader contact number</label>
                                    <input className="form-control srp-input-team-contact" placeholder="Enter contact number" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* 8. Upload Documents */}
                <div className="card shadow mb-4 srp-card-documents">
                    <div className="card-header bg-success text-white srp-card-header-documents" style={{ fontSize: "20px" }}>
                        8. Upload Documents
                    </div>
                    <div className="card-body srp-card-body-documents">
                        <div className="row mb-3 srp-row-documents-1">
                            <div className="col-md-6 srp-col-photo">
                                <label className="form-label srp-label-photo">User Photograph</label>
                                <input type="file" className="form-control srp-input-photo" />
                            </div>
                            <div className="col-md-6 srp-col-idproof">
                                <label className="form-label srp-label-idproof">ID Proof</label>
                                <input type="file" className="form-control srp-input-idproof" />
                            </div>
                        </div>
                        <div className="row srp-row-documents-2">
                            <div className="col-md-6 srp-col-bonafide">
                                <label className="form-label srp-label-bonafide">Bonafide Certificate</label>
                                <input type="file" className="form-control srp-input-bonafide" />
                            </div>
                            <div className="col-md-6 srp-col-idea">
                                <label className="form-label srp-label-idea">Idea PPT / PDF</label>
                                <input type="file" className="form-control srp-input-idea" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="form-check mb-4 srp-declaration">
                    <input className="form-check-input srp-checkbox-declaration" type="checkbox" id="declaration" />
                    <label className="form-check-label srp-label-declaration" htmlFor="declaration">
                        I hereby declare that the above mentioned details are true and correct
                    </label>
                </div>

                <div className="text-center mt-4 srp-button-group">
                    <button type="submit" className="btn btn-success me-3 srp-btn-submit px-5">Submit</button>
                    <button type="button" className="btn btn-secondary srp-btn-reset px-5" onClick={handleReset}>Reset</button>
                </div>

            </form>
        </div>
    );
}