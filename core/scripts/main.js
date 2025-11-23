export class Home {
  constructor() {
    (this.nameInput = document.getElementById("name")),
      (this.nameErr = document.getElementById("nameErr")),
      (this.nameRepeat = document.getElementById("nameRepeat")),
      (this.urlInput = document.getElementById("url")),
      (this.urlErr = document.getElementById("urlErr")),
      (this.searchInput = document.getElementById("searchInput")),
      (this.submitBtn = document.getElementById("submitBtn")),
      (this.updateBtn = document.getElementById("updateBtn")),
      (this.tableBody = document.getElementById("tableBody")),
      (this.allData = JSON.parse(localStorage.getItem("bookmarkList")) || []),
      (this.updateIndex = null),
      this.displayData(this.allData),
      this.setEvents();
  }
  setEvents() {
    this.submitBtn.addEventListener("click", () => this.addItem()),
      this.updateBtn.addEventListener("click", () => this.updateItem()),
      this.nameInput.addEventListener("input", () => this.validationName()),
      this.urlInput.addEventListener("input", () => this.validationUrl()),
      this.searchInput.addEventListener("input", () => this.search()),
      this.tableBody.addEventListener("click", (t) => {
        t.target.classList.contains("update")
          ? this.setCurrentItem(t.target.dataset.index)
          : t.target.classList.contains("delete") &&
            this.deleteItem(t.target.dataset.index);
      });
  }
  addItem() {
    if (this.validationName() && this.validationUrl()) {
      let t = { name: this.nameInput.value, url: this.urlInput.value };
      this.allData.push(t),
        this.clearInputs(),
        localStorage.setItem("bookmarkList", JSON.stringify(this.allData)),
        this.displayData(this.allData);
    }
  }
  deleteItem(t) {
    this.allData.splice(t, 1),
      localStorage.setItem("bookmarkList", JSON.stringify(this.allData)),
      this.displayData(this.allData);
  }
  setCurrentItem(t) {
    this.submitBtn.classList.add("d-none"),
      this.updateBtn.classList.remove("d-none"),
      (this.nameInput.value = this.allData[t].name),
      (this.urlInput.value = this.allData[t].url),
      (this.updateIndex = t);
  }
  updateItem() {
    if (this.validationName() && this.validationUrl()) {
      let t = { name: this.nameInput.value, url: this.urlInput.value };
      this.allData.splice(this.updateIndex, 1, t),
        localStorage.setItem("bookmarkList", JSON.stringify(this.allData)),
        this.clearInputs(),
        this.displayData(this.allData),
        this.updateBtn.classList.add("d-none"),
        this.submitBtn.classList.remove("d-none");
    }
  }
  displayData(t) {
    let e = "";
    t.forEach((t, a) => {
      e += `
          <tr>
            <td>${a + 1}</td>
            <td>${t.name}</td>
            <td><a href="${
              t.url
            }" target="_blank" class="btn text-white"> <i class="fas fa-eye"></i> Visit</a></td>
            <td><button data-index="${a}" class="update btn bg-secondary text-white"><i class="fa-solid fa-pen-to-square"></i> Update</button></td>
            <td><button data-index="${a}" class="delete btn bg-danger text-white"><i class="fas fa-trash"></i> Delete</button></td>
          </tr>`;
    }),
      (this.tableBody.innerHTML = e);
  }
  clearInputs() {
    (this.nameInput.value = ""),
      (this.urlInput.value = ""),
      this.nameInput.classList.remove("is-valid", "is-inValid"),
      this.urlInput.classList.remove("is-valid", "is-inValid");
  }
  validationName() {
    return this.checkName() && !this.nameAlreadyExist(this.nameInput.value)
      ? (this.nameInput.classList.add("is-valid"),
        this.nameInput.classList.remove("is-inValid"),
        !0)
      : (this.nameInput.classList.add("is-inValid"),
        this.nameInput.classList.remove("is-valid"),
        !1);
  }
  checkName() {
    let t = this.nameInput.value;
    return /^[\w ]{3,12}$/.test(t)
      ? (this.nameErr.classList.add("d-none"), !0)
      : (this.nameErr.classList.remove("d-none"), !1);
  }
  nameAlreadyExist(t) {
    let e = this.allData.some((e) => e.name === t);
    return this.nameRepeat.classList.toggle("d-none", !e), e;
  }
  validationUrl() {
    return this.checkUrl()
      ? (this.urlInput.classList.add("is-valid"),
        this.urlInput.classList.remove("is-inValid"),
        !0)
      : (this.urlInput.classList.add("is-inValid"),
        this.urlInput.classList.remove("is-valid"),
        !1);
  }
  checkUrl() {
    let t = this.urlInput.value;
    return /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-]*)*$/.test(t)
      ? (this.urlErr.classList.add("d-none"), !0)
      : (this.urlErr.classList.remove("d-none"), !1);
  }
  search() {
    let t = this.searchInput.value.toLowerCase(),
      e = this.allData.filter((e) => e.name.toLowerCase().includes(t));
    this.displayData(e);
  }
}
