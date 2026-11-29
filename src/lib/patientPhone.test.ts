import { describe, expect, it } from "bun:test";
import { findPatientsByCellphone, normalizeCellphone } from "./patientPhone";

describe("patient cellphone matching", () => {
  it("finds the existing patient when the same cellphone uses a different South African format", () => {
    const patient = { id: "patient-1", phone: "+27 82 555 0198" };

    expect(normalizeCellphone(patient.phone)).toBe("0825550198");
    expect(findPatientsByCellphone([patient], "082 555 0198")).toEqual([patient]);
    expect(findPatientsByCellphone([patient], "083 555 0198")).toEqual([]);
  });
});