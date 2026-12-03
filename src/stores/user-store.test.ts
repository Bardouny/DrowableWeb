import { createElement } from "react";
import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Authontication } from "@/models/Authontication";
import { PersonalInfo } from "@/models/PersonalInfo";
import { User } from "@/models/User";
import { clearLoggedInUser, setLoggedInUser, useLoggedInUser } from "./user-store";

function CurrentUserName() {
  const user = useLoggedInUser();
  return createElement("span", null, user?.personalInfo.firstName ?? "Signed out");
}

describe("logged-in user store", () => {
  afterEach(() => {
    clearLoggedInUser();
  });

  it("makes the signed-in user available reactively", () => {
    render(createElement(CurrentUserName));
    expect(screen.getByText("Signed out")).toBeInTheDocument();

    const user = new User({
      authontication: new Authontication({ email: "test@example.com" }),
      personalInfo: new PersonalInfo({ firstName: "Ada", lastName: "Lovelace" }),
    });

    act(() => setLoggedInUser(user));

    expect(screen.getByText("Ada")).toBeInTheDocument();
  });
});
