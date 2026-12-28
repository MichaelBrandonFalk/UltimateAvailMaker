(function wireUltimateAvailMaker() {
  "use strict";

  const Core = window.UltimateAvailMaker;
  const XLSX = window.XLSX;
  let convertWorkbook = null;
  let convertedSheet = null;
  const previewSheets = { movie: null, tv: null, convert: null };
  const sourceNames = { movie: "", tv: "", convert: "" };

  const $ = function select(selector, scope) {
    return (scope || document).querySelector(selector);
  };

  const $$ = function selectAll(selector, scope) {
    return Array.from((scope || document).querySelectorAll(selector));
  };

  document.addEventListener("DOMContentLoaded", function init() {
    $('[data-version]').textContent = Core.VERSION_LABEL;
    const downloadActions = $(".download-actions");
    if (downloadActions && window.location.protocol === "file:") downloadActions.hidden = true;
    wireTabs();
    wireDateInputs();
    wireDatePickers();
    wireClearForms();
    wireMovie();
    wireTv();
    wireConversion();
    addEpisodeRow();
  });

  function wireTabs() {
    $$("[data-tab-button]").forEach(function addTabHandler(button) {
      button.addEventListener("click", function switchTab() {
        setActiveTab(button.dataset.tabButton);
      });
    });

    $$("[data-clear-preview]").forEach(function addClearHandler(button) {
      button.addEventListener("click", function clearPreview() {
        const key = button.dataset.clearPreview;
        clearPreviewState(key);
        setStatus(key, "");
      });
    });

    $$("[data-copy-preview]").forEach(function addCopyHandler(button) {
      button.addEventListener("click", async function copyPreview() {
        const key = button.dataset.copyPreview;
        const withHeaders = button.dataset.copyHeaders === "true";
        try {
          await copySheetRows(previewSheets[key], withHeaders);
          setStatus(key, withHeaders ? "Copied with headers." : "Copied without headers.", "ok");
        } catch (err) {
          setStatus(key, err.message || String(err), "error");
        }
      });
    });
  }

  function setActiveTab(tab) {
    $$("[data-tab-button]").forEach(function update(button) {
      const active = button.dataset.tabButton === tab;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
    $$("[data-tab-panel]").forEach(function update(panel) {
      panel.hidden = panel.dataset.tabPanel !== tab;
    });
  }

  function wireClearForms() {
    $$("[data-clear-form]").forEach(function addClearFormHandler(button) {
      button.addEventListener("click", function clearClicked() {
        clearArea(button.dataset.clearForm);
      });
    });
  }

  function wireDateInputs() {
    document.addEventListener("blur", function normalizeOnBlur(event) {
      if (isDateInput(event.target)) normalizeAndSyncDateInput(event.target);
    }, true);

    document.addEventListener("change", function normalizeOnChange(event) {
      if (isDateInput(event.target)) normalizeAndSyncDateInput(event.target);
    });

    document.addEventListener("paste", function normalizeOnPaste(event) {
      if (!isDateInput(event.target)) return;
      setTimeout(function normalizeAfterPaste() {
        normalizeAndSyncDateInput(event.target);
      }, 0);
    });
  }

  function wireDatePickers() {
    $$("[data-date-picker]").forEach(function addPickerHandler(picker) {
      const target = pickerTarget(picker);
      if (target) syncDatePickerFromInput(target);
      picker.addEventListener("change", function pickerChanged() {
        const input = pickerTarget(picker);
        if (!input) return;
        input.value = picker.value;
        normalizeAndSyncDateInput(input);
      });
      picker.addEventListener("click", function pickerClicked() {
        openDatePicker(picker);
      });
    });
  }

  function openDatePicker(picker) {
    const input = pickerTarget(picker);
    if (input) picker.value = Core.coerceToYmd(input.value) || "";
    if (typeof picker.showPicker !== "function") return;
    try {
      picker.showPicker();
    } catch (err) {
      // Some browsers reject showPicker outside direct user activation.
    }
  }

  function wireMovie() {
    $("#add-movie-row").addEventListener("click", function addBlankMovieRow() {
      if (movieRowsAreBlank()) {
        const current = formObject($("#movie-form"));
        if (movieObjectHasData(current)) addMovieRow(current);
      }
      addMovieRow();
    });

    $("#apply-movie-start").addEventListener("click", function applyMovieStart() {
      applyMovieDate("startDate", $("#movie-start").value);
    });

    $("#apply-movie-end").addEventListener("click", function applyMovieEnd() {
      applyMovieDate("endDate", $("#movie-end").value);
    });

    $("#movie-import-file").addEventListener("change", async function importMovie(event) {
      await handleWhatsOnImport(event, "movie");
    });

    $("#movie-metadata-file").addEventListener("change", async function importMovieMetadata(event) {
      await handleMetadataImport(event, "movie");
    });

    $$("[data-build-movie]").forEach(function addBuildHandler(button) {
      button.addEventListener("click", function buildMovie() {
        try {
          const target = button.dataset.buildMovie;
          const input = formObject($("#movie-form"));
          input.movies = readMovieRows();
          const sheet = Core.buildMovieSheet(input, target);
          const filename = fileName(target, sourceNames.movie || input.title || firstMovieTitle(input.movies) || "Movie");
          downloadWorkbook([sheet], filename);
          showPreview("movie", sheet);
          setStatus("movie", "Created " + filename + ".", "ok");
        } catch (err) {
          setStatus("movie", err.message || String(err), "error");
        }
      });
    });
  }

  function wireTv() {
    $("#add-episode-row").addEventListener("click", function addBlankRow() {
      addEpisodeRow();
    });

    $("#tv-import-file").addEventListener("change", async function importTv(event) {
      await handleWhatsOnImport(event, "tv");
    });

    $("#tv-metadata-file").addEventListener("change", async function importTvMetadata(event) {
      await handleMetadataImport(event, "tv");
    });

    $("#apply-tv-start").addEventListener("click", function applyStart() {
      applyTvDate("startDate", $("#tv-start").value);
    });

    $("#apply-tv-end").addEventListener("click", function applyEnd() {
      applyTvDate("endDate", $("#tv-end").value);
    });

    $("#paste-episodes-run").addEventListener("click", function pasteEpisodes() {
      const text = $("#episode-paste").value.trim();
      if (!text) return;
      const rows = parseTextMatrix(text).filter(function notBlank(row) {
        return row.some(function hasCell(cell) { return String(cell || "").trim(); });
      });
      if (!rows.length) return;
      $("#episode-body").replaceChildren();
      rows.forEach(function addParsedRow(row) {
        const first = row[0] && String(row[0]).trim().toLowerCase();
        if (first === "season #" || first === "season number" || first === "seasonnumber" || first === "episode #" || first === "episode number" || first === "episodenumber") return;
        const hasSeasonColumns = row.length >= 8;
        addEpisodeRow(hasSeasonColumns ? {
          seasonNumber: row[0] || "",
          seasonSku: row[1] || "",
          episodeNumber: row[2] || "",
          episodeName: row[3] || "",
          episodeSku: row[4] || "",
          gracenoteEpisodeId: row[5] || "",
          startDate: row[6] || "",
          endDate: row[7] || ""
        } : {
          episodeNumber: row[0] || "",
          episodeName: row[1] || "",
          episodeSku: row[2] || "",
          gracenoteEpisodeId: row[3] || "",
          startDate: row[4] || "",
          endDate: row[5] || ""
        });
      });
      if (!$("#episode-body").children.length) addEpisodeRow();
    });

    $$("[data-build-tv]").forEach(function addBuildHandler(button) {
      button.addEventListener("click", function buildTv() {
        try {
          const target = button.dataset.buildTv;
          const input = formObject($("#tv-form"));
          input.episodes = readEpisodeRows();
          const sheet = Core.buildTvSheet(input, target);
          const filename = fileName(target, sourceNames.tv || input.seriesName || "TV");
          downloadWorkbook([sheet], filename);
          showPreview("tv", sheet);
          setStatus("tv", "Created " + filename + ".", "ok");
        } catch (err) {
          setStatus("tv", err.message || String(err), "error");
        }
      });
    });
  }

  function wireConversion() {
    $("#convert-file").addEventListener("change", async function readFile(event) {
      const file = event.target.files && event.target.files[0];
      convertWorkbook = null;
      convertedSheet = null;
      sourceNames.convert = file ? baseFileName(file.name) : "";
      previewSheets.convert = null;
      $("#convert-download").disabled = true;
      $("#convert-sheet").replaceChildren();
      $("#convert-sheet").disabled = true;
      updateCopyButtons("convert");
      if (!file) return;

      try {
        const buffer = await file.arrayBuffer();
        convertWorkbook = XLSX.read(buffer, { type: "array", cellDates: true });
        convertWorkbook.SheetNames.forEach(function addOption(name) {
          const option = document.createElement("option");
          option.value = name;
          option.textContent = name;
          $("#convert-sheet").append(option);
        });
        $("#convert-sheet").disabled = convertWorkbook.SheetNames.length <= 1;
        selectLikelyAvailSheet(convertWorkbook);
        setStatus("convert", "Loaded " + file.name + ".", "ok");
      } catch (err) {
        setStatus("convert", err.message || String(err), "error");
      }
    });

    $("#convert-run").addEventListener("click", function convertRun() {
      try {
        const target = $("#convert-target").value;
        const matrix = matrixForConversion();
        convertedSheet = Core.convertMatrix(matrix, target);
        showPreview("convert", convertedSheet);
        $("#convert-download").disabled = false;
        setStatus("convert", "Converted to " + targetLabel(target) + ".", "ok");
      } catch (err) {
        $("#convert-download").disabled = true;
        setStatus("convert", err.message || String(err), "error");
      }
    });

    $("#convert-download").addEventListener("click", function downloadConverted() {
      if (!convertedSheet) return;
      const filenameTitle = titleFromSheet(convertedSheet) || sourceNames.convert || "Converted";
      const filename = fileName(convertedSheet.target, filenameTitle);
      downloadWorkbook([convertedSheet], filename);
      setStatus("convert", "Created " + filename + ".", "ok");
    });
  }

  function formObject(form) {
    const data = new FormData(form);
    const out = {};
    data.forEach(function collect(value, key) {
      const field = form.elements[key];
      const raw = String(value || "").trim();
      out[key] = field && isDateInput(field) ? (Core.coerceToYmd(raw) || raw) : raw;
    });
    return out;
  }

  function clearArea(key) {
    if (key === "movie") {
      $("#movie-form").reset();
      $("#movie-import-file").value = "";
      $("#movie-metadata-file").value = "";
      $("#movie-body").replaceChildren();
      showMovieList(false);
      sourceNames.movie = "";
      clearPreviewState("movie");
      setStatus("movie", "");
      return;
    }

    if (key === "tv") {
      $("#tv-form").reset();
      $("#tv-import-file").value = "";
      $("#tv-metadata-file").value = "";
      $("#episode-paste").value = "";
      $("#episode-body").replaceChildren();
      sourceNames.tv = "";
      addEpisodeRow();
      clearPreviewState("tv");
      setStatus("tv", "");
      return;
    }

    if (key === "convert") {
      convertWorkbook = null;
      convertedSheet = null;
      sourceNames.convert = "";
      $("#convert-file").value = "";
      $("#convert-paste").value = "";
      $("#convert-sheet").replaceChildren();
      $("#convert-sheet").disabled = true;
      $("#convert-download").disabled = true;
      clearPreviewState("convert");
      setStatus("convert", "");
    }
  }

  function clearPreviewState(key) {
    previewSheets[key] = null;
    $("#" + key + "-preview").replaceChildren();
    updateCopyButtons(key);
  }

  function addMovieRow(values) {
    const row = document.createElement("tr");
    row.innerHTML = [
      '<td><input data-movie-field="title"></td>',
      '<td><input data-movie-field="sku"></td>',
      '<td><input data-movie-field="gracenoteId"></td>',
      '<td><input data-movie-field="startDate" data-date-input placeholder="yyyy-mm-dd"></td>',
      '<td><input data-movie-field="endDate" data-date-input placeholder="yyyy-mm-dd"></td>',
      '<td><button type="button" class="icon-action" aria-label="Remove row">×</button></td>'
    ].join("");

    Object.entries(values || {}).forEach(function setValue(entry) {
      const input = $('[data-movie-field="' + entry[0] + '"]', row);
      if (input) input.value = isDateInput(input) ? (Core.coerceToYmd(entry[1]) || entry[1]) : entry[1];
    });

    $(".icon-action", row).addEventListener("click", function removeRow() {
      row.remove();
      if (!$("#movie-body").children.length) showMovieList(false);
    });

    $("#movie-body").append(row);
    showMovieList(true);
  }

  function setMovieRows(movies, showList) {
    $("#movie-body").replaceChildren();
    if (showList) {
      (movies || []).forEach(function addImportedMovie(movie) {
        addMovieRow(movie);
      });
    }
    showMovieList(!!showList && !!$("#movie-body").children.length);
  }

  function showMovieList(show) {
    const surface = $("#movie-list-surface");
    if (surface) surface.hidden = !show;
  }

  function applyMovieDate(fieldName, value) {
    const normalized = Core.coerceToYmd(value);
    if (!normalized) {
      setStatus("movie", fieldName === "startDate" ? "Choose a valid Start Date first." : "Choose a valid End Date first.", "error");
      return;
    }
    if (movieRowsAreBlank()) {
      setStatus("movie", "Upload or add movie rows before applying a date to the list.", "error");
      return;
    }
    $$('[data-movie-field="' + fieldName + '"]', $("#movie-body")).forEach(function setDate(input) {
      input.value = normalized;
    });
    const source = fieldName === "startDate" ? $("#movie-start") : $("#movie-end");
    if (source) {
      source.value = normalized;
      syncDatePickerFromInput(source);
    }
    setStatus("movie", (fieldName === "startDate" ? "Start" : "End") + " date applied to every movie row.", "ok");
  }

  function readMovieRows() {
    return $$("tr", $("#movie-body")).map(function mapRow(row) {
      return movieRowObject(row);
    });
  }

  function movieRowsAreBlank() {
    const rows = readMovieRows();
    return !rows.length || rows.every(function isBlank(row) {
      return !movieObjectHasData(row);
    });
  }

  function movieObjectHasData(movie) {
    return ["title", "sku", "gracenoteId", "startDate", "endDate"].some(function hasField(key) {
      return cleanText(movie && movie[key]);
    });
  }

  function movieRowObject(row) {
    const out = readMetadataDateFlags(row);
    $$("[data-movie-field]", row).forEach(function collect(input) {
      const raw = input.value.trim();
      out[input.dataset.movieField] = isDateInput(input) ? (Core.coerceToYmd(raw) || raw) : raw;
    });
    return out;
  }

  function setMovieRowValues(row, values, options) {
    const opts = options || {};
    setMetadataDateFlags(row, values);
    Object.entries(values || {}).forEach(function setValue(entry) {
      const input = $('[data-movie-field="' + entry[0] + '"]', row);
      if (!input || entry[1] === undefined || entry[1] === null) return;
      if (opts.fillOnlyBlank && cleanText(input.value)) return;
      input.value = isDateInput(input) ? (Core.coerceToYmd(entry[1]) || entry[1]) : entry[1];
    });
  }

  function firstMovieTitle(movies) {
    const movie = (movies || []).find(function findTitle(row) {
      return cleanText(row.title);
    });
    return movie ? movie.title : "";
  }

  function addEpisodeRow(values) {
    const row = document.createElement("tr");
    row.innerHTML = [
      '<td><input data-episode-field="seasonNumber" inputmode="numeric"></td>',
      '<td><input data-episode-field="seasonSku"></td>',
      '<td><input data-episode-field="episodeNumber" inputmode="numeric"></td>',
      '<td><input data-episode-field="episodeName"></td>',
      '<td><input data-episode-field="episodeSku"></td>',
      '<td><input data-episode-field="gracenoteEpisodeId"></td>',
      '<td><input data-episode-field="startDate" data-date-input placeholder="yyyy-mm-dd"></td>',
      '<td><input data-episode-field="endDate" data-date-input placeholder="yyyy-mm-dd"></td>',
      '<td><button type="button" class="icon-action" aria-label="Remove row">×</button></td>'
    ].join("");

    const defaults = Object.assign({
      seasonNumber: $("#season-number") ? $("#season-number").value : "",
      seasonSku: $("#season-sku") ? $("#season-sku").value : ""
    }, values || {});

    setEpisodeRowValues(row, defaults);

    $(".icon-action", row).addEventListener("click", function removeRow() {
      row.remove();
      if (!$("#episode-body").children.length) addEpisodeRow();
    });

    $("#episode-body").append(row);
  }

  function applyTvDate(fieldName, value) {
    const normalized = Core.coerceToYmd(value);
    if (!normalized) {
      setStatus("tv", fieldName === "startDate" ? "Choose a valid Start Date first." : "Choose a valid End Date first.", "error");
      return;
    }
    $$('[data-episode-field="' + fieldName + '"]', $("#episode-body")).forEach(function setDate(input) {
      input.value = normalized;
    });
    const source = fieldName === "startDate" ? $("#tv-start") : $("#tv-end");
    if (source) {
      source.value = normalized;
      syncDatePickerFromInput(source);
    }
    setStatus("tv", (fieldName === "startDate" ? "Start" : "End") + " date applied to every episode row.", "ok");
  }

  function readEpisodeRows() {
    return $$("tr", $("#episode-body")).map(function mapRow(row) {
      const out = readMetadataDateFlags(row);
      $$("[data-episode-field]", row).forEach(function collect(input) {
        const raw = input.value.trim();
        out[input.dataset.episodeField] = isDateInput(input) ? (Core.coerceToYmd(raw) || raw) : raw;
      });
      return out;
    });
  }

  function isDateInput(input) {
    return input && input.matches && input.matches("[data-date-input]");
  }

  function normalizeDateInput(input) {
    const raw = input.value.trim();
    if (!raw) return "";
    const normalized = Core.coerceToYmd(raw);
    if (normalized) input.value = normalized;
    return normalized;
  }

  function normalizeAndSyncDateInput(input) {
    const normalized = normalizeDateInput(input);
    syncDatePickerFromInput(input);
    return normalized;
  }

  function syncDatePickerFromInput(input) {
    const picker = datePickerForInput(input);
    if (!picker) return;
    picker.value = Core.coerceToYmd(input.value) || "";
  }

  function datePickerForInput(input) {
    if (!input || !input.id) return null;
    return $$("[data-date-picker]").find(function matchesTarget(picker) {
      return picker.dataset.dateTarget === input.id;
    }) || null;
  }

  function pickerTarget(picker) {
    return picker && picker.dataset.dateTarget ? document.getElementById(picker.dataset.dateTarget) : null;
  }

  async function handleWhatsOnImport(event, preferredArea) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    try {
      const { matrix, imported: initialImport } = await importWhatsOnFile(file);
      let imported = initialImport;
      const target = preferredArea === "tv" && imported.tv
        ? "tv"
        : preferredArea === "movie" && imported.movie
          ? "movie"
          : imported.tv
            ? "tv"
            : imported.movie
              ? "movie"
              : "";
      if (!target) throw new Error("No Movie or TV rows found in upload.");
      if (target === "tv" && imported.fourDigitEpisodes.length) {
        const fourDigitEpisodeDigits = await chooseWhatsOnEpisodeFormat();
        if (!fourDigitEpisodeDigits) {
          event.target.value = "";
          setStatus(preferredArea, "WhatsOn import canceled.");
          return;
        }
        imported = Core.importWhatsOnMatrix(matrix, { fourDigitEpisodeDigits });
      }
      if (target !== preferredArea) {
        clearUploadInput(preferredArea, "whatson");
        setStatus(preferredArea, "");
      }

      if (target === "movie") {
        sourceNames.movie = baseFileName(file.name);
        setActiveTab("movie");
        applyWhatsOnMovie(imported, file.name);
      } else {
        sourceNames.tv = baseFileName(file.name);
        setActiveTab("tv");
        applyWhatsOnTv(imported, file.name);
      }
    } catch (err) {
      event.target.value = "";
      setStatus(preferredArea, err.message || String(err), "error");
    }
  }

  function chooseWhatsOnEpisodeFormat() {
    const dialog = $("#whatson-episode-format");
    return new Promise(function waitForChoice(resolve) {
      dialog.returnValue = "";
      dialog.addEventListener("close", function readChoice() {
        resolve(Number(dialog.returnValue));
      }, { once: true });
      dialog.showModal();
    });
  }

  async function handleMetadataImport(event, preferredArea) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const hasTvContext = tvHasExistingRecords();
    const hasMovieContext = !hasTvContext && movieHasExistingRecords();
    const hasTvRows = !episodeRowsAreBlank();
    const hasMovieRows = !movieRowsAreBlank();
    const statusArea = hasTvContext ? "tv" : hasMovieContext ? "movie" : preferredArea;
    const options = metadataOptions(preferredArea, hasTvContext, hasMovieContext, hasMovieRows);

    try {
      const imported = await importMetadataFile(file, options);
      const target = metadataTarget(imported, preferredArea, hasTvContext, hasMovieContext);
      if (!target) throw new Error(hasTvContext ? "No matching TV metadata rows found for the current WhatsOn records." : hasMovieContext ? "No matching movie metadata row found for the current Movie fields." : "No Movie or TV metadata rows found in upload.");
      if (!sourceNames[target]) sourceNames[target] = baseFileName(file.name);
      if (target !== preferredArea) {
        clearUploadInput(preferredArea, "metadata");
        setStatus(preferredArea, "");
      }

      if (target === "movie") {
        setActiveTab("movie");
        const result = applyMetadataMovie(imported.movie, imported.movies || [], { allowCreateRows: !hasMovieRows && !hasMovieContext });
        const message = hasMovieRows
          ? "Loaded Metadata Smart Sheet " + file.name + ": " + result.matchedRows + " existing movie row(s) matched; no new rows created."
          : result.createdRows > 1
            ? "Loaded Metadata Smart Sheet " + file.name + ": " + result.createdRows + " movie row(s)."
            : "Loaded Metadata Smart Sheet " + file.name + ": movie dates and blank fields populated.";
        setMetadataStatus("movie", message, result.rows);
      } else {
        setActiveTab("tv");
        const result = applyMetadataTv(imported.tv, imported.tvSeasons || [], { allowCreateRows: !hasTvRows });
        const message = hasTvRows
          ? "Loaded Metadata Smart Sheet " + file.name + ": " + result.matchedRows + " existing episode row(s) matched; no new rows created."
          : "Loaded Metadata Smart Sheet " + file.name + ": " + (imported.tvSeasons || []).length + " season group(s), " + result.createdRows + " episode row(s).";
        setMetadataStatus("tv", message, result.rows);
      }
    } catch (err) {
      setStatus(statusArea, err.message || String(err), "error");
    }
  }

  function setMetadataStatus(area, message, rows) {
    const start = rows.filter(row => row.startDateNeedsInput).map(row => row.metadataRow);
    const end = rows.filter(row => row.endDateNeedsInput).map(row => row.metadataRow);
    const warnings = [];
    if (start.length) warnings.push("Missing or invalid VOD Start Date in Metadata rows " + start.join(", ") + ".");
    if (end.length) warnings.push("Invalid Term End Date in Metadata rows " + end.join(", ") + ".");
    if (warnings.length) warnings.push("Review the dates and enter confirmed dates before exporting.");
    setStatus(area, [message, ...warnings].join(" "), warnings.length ? "warning" : "ok");
  }

  function setMetadataDateFlags(row, values) {
    if (!values || !values.metadataRow) return;
    row.dataset.startDateNeedsInput = values.startDateNeedsInput ? "true" : "";
    row.dataset.endDateNeedsInput = values.endDateNeedsInput ? "true" : "";
  }

  function readMetadataDateFlags(row) {
    const out = {};
    if (row.dataset.startDateNeedsInput) out.startDateNeedsInput = true;
    if (row.dataset.endDateNeedsInput) out.endDateNeedsInput = true;
    return out;
  }

  function metadataTarget(imported, preferredArea, hasTvContext, hasMovieContext) {
    if (hasTvContext) return imported.tv ? "tv" : "";
    if (hasMovieContext) return imported.movie || (imported.movies && imported.movies.length) ? "movie" : "";
    if (preferredArea === "movie" && (imported.movie || (imported.movies && imported.movies.length))) return "movie";
    if (preferredArea === "tv" && imported.tv) return "tv";
    if (imported.movie || (imported.movies && imported.movies.length)) return "movie";
    return imported.tv ? "tv" : "";
  }

  function clearUploadInput(area, kind) {
    const id = area === "movie"
      ? kind === "metadata" ? "movie-metadata-file" : "movie-import-file"
      : kind === "metadata" ? "tv-metadata-file" : "tv-import-file";
    const input = document.getElementById(id);
    if (input) input.value = "";
  }

  function applyWhatsOnMovie(imported, fileName) {
    if (!imported.movie) throw new Error("No movie rows found in upload.");
    const movies = imported.movies && imported.movies.length ? imported.movies : [imported.movie];
    fillForm($("#movie-form"), movies[0]);
    setMovieRows(movies, movies.length > 1);
    setStatus("movie", "Loaded " + fileName + ": " + movies.length + " movie row(s). Review fields and add dates before exporting.", "ok");
  }

  function applyWhatsOnTv(imported, fileName) {
    if (!imported.tv) throw new Error("No episode rows found in upload.");
    const seasons = imported.tvSeasons && imported.tvSeasons.length ? imported.tvSeasons : [imported.tv];
    fillForm($("#tv-form"), seasons[0]);
    $("#episode-body").replaceChildren();
    let episodeCount = 0;
    seasons.forEach(function addImportedSeason(season) {
      season.episodes.forEach(function addImportedEpisode(episode) {
        episodeCount += 1;
        addEpisodeRow(Object.assign({}, episode, {
          seasonNumber: episode.seasonNumber || season.seasonNumber,
          seasonSku: episode.seasonSku || season.seasonSku
        }));
      });
    });
    if (!$("#episode-body").children.length) addEpisodeRow();
    setStatus("tv", "Loaded " + fileName + ": " + seasons.length + " season(s), " + episodeCount + " episode row(s). Review fields and add dates before exporting.", "ok");
  }

  function metadataOptions(preferredArea, hasTvContext, hasMovieContext, hasMovieRows) {
    if (hasTvContext || preferredArea === "tv") {
      return {
        preferredSeriesName: $("#series-name").value,
        preferredSeriesSku: $("#series-sku").value
      };
    }
    if (hasMovieRows) return {};
    if (hasMovieContext || preferredArea === "movie") return { preferredTitle: $("#movie-title").value };
    return {};
  }

  function tvHasExistingRecords() {
    return !!sourceNames.tv
      || ["series-name", "season-number", "series-sku", "season-sku", "tv-start", "tv-end"].some(function hasValue(id) {
        const input = document.getElementById(id);
        return input && cleanText(input.value);
      })
      || !episodeRowsAreBlank();
  }

  function movieHasExistingRecords() {
    return !!sourceNames.movie
      || ["movie-title", "movie-sku", "movie-start", "movie-end", "movie-gracenote"].some(function hasValue(id) {
        const input = document.getElementById(id);
        return input && cleanText(input.value);
      })
      || !movieRowsAreBlank();
  }

  async function importWhatsOnFile(file) {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array", cellDates: false });
    let lastError = null;
    for (let i = 0; i < workbook.SheetNames.length; i += 1) {
      const sheetName = workbook.SheetNames[i];
      try {
        const matrix = sheetToMatrix(workbook.Sheets[sheetName]);
        const imported = Core.importWhatsOnMatrix(matrix);
        if (imported.movie || imported.tv) return { matrix, imported };
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error("Could not read the upload.");
  }

  async function importMetadataFile(file, options) {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array", cellDates: false, raw: true });
    let lastError = null;
    for (let i = 0; i < workbook.SheetNames.length; i += 1) {
      const sheetName = workbook.SheetNames[i];
      try {
        const imported = Core.importMetadataSmartSheetMatrix(sheetToMatrix(workbook.Sheets[sheetName], 0), options || {});
        if (imported.movie || (imported.movies && imported.movies.length) || imported.tv) return imported;
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error("Could not read the Metadata Smart Sheet.");
  }

  function applyMetadataMovie(movie, movies, options) {
    const allowCreateRows = !options || options.allowCreateRows !== false;
    const hasExistingRows = !movieRowsAreBlank();
    const sourceMovies = hasExistingRows || allowCreateRows
      ? (movies && movies.length ? movies : movie ? [movie] : [])
      : (movie ? [movie] : movies || []);
    const movieRows = sourceMovies.filter(movieObjectHasData);
    if (!movieRows.length) return { createdRows: 0, matchedRows: 0, rows: [] };

    if (hasExistingRows) {
      const rows = mergeMetadataMovies(movieRows);
      return { createdRows: 0, matchedRows: rows.length, rows };
    }

    if (movieRows.length > 1 && allowCreateRows) {
      fillForm($("#movie-form"), movieRows[0], { fillOnlyBlank: true });
      setMovieRows(movieRows, true);
      return { createdRows: movieRows.length, matchedRows: 0, rows: movieRows };
    }

    fillForm($("#movie-form"), movieRows[0], { fillOnlyBlank: true });
    return { createdRows: 0, matchedRows: 0, rows: [movieRows[0]] };
  }

  function mergeMetadataMovies(movies) {
    const used = new Set();
    const matchedRows = [];
    $$("tr", $("#movie-body")).forEach(function mergeRow(row) {
      const current = movieRowObject(row);
      const matchIndex = movies.findIndex(function findMatch(movie, index) {
        return !used.has(index) && metadataMovieMatches(current, movie);
      });
      if (matchIndex < 0) return;
      used.add(matchIndex);
      matchedRows.push(movies[matchIndex]);
      setMovieRowValues(row, movies[matchIndex], { fillOnlyBlank: true });
    });
    return matchedRows;
  }

  function metadataMovieMatches(current, movie) {
    const currentSku = cleanText(current.sku);
    const movieSku = cleanText(movie.sku);
    if (currentSku && movieSku && currentSku === movieSku) return true;
    if (currentSku || movieSku) return false;
    const currentTitle = matchText(current.title);
    const movieTitle = matchText(movie.title);
    return !!(currentTitle && movieTitle && currentTitle === movieTitle);
  }

  function applyMetadataTv(tv, tvSeasons, options) {
    const allowCreateRows = !options || options.allowCreateRows !== false;
    const seasons = tvSeasons.length ? tvSeasons : [tv];
    fillForm($("#tv-form"), seasons[0], { fillOnlyBlank: true });
    const episodes = seasons.flatMap(function flattenSeason(season) {
      return (season.episodes || []).map(function addSeasonDefaults(episode) {
        return Object.assign({}, episode, {
          seasonNumber: episode.seasonNumber || season.seasonNumber,
          seasonSku: episode.seasonSku || season.seasonSku,
          startDate: episode.startDate,
          endDate: episode.endDate
        });
      });
    });

    if (!episodes.length) return { createdRows: 0, matchedRows: 0, rows: [] };
    if (episodeRowsAreBlank()) {
      if (!allowCreateRows) return { createdRows: 0, matchedRows: 0, rows: [] };
      $("#episode-body").replaceChildren();
      episodes.forEach(function addImportedEpisode(episode) {
        addEpisodeRow(episode);
      });
      return { createdRows: episodes.length, matchedRows: 0, rows: episodes };
    }
    const rows = mergeMetadataEpisodes(episodes);
    return { createdRows: 0, matchedRows: rows.length, rows };
  }

  function mergeMetadataEpisodes(episodes) {
    const used = new Set();
    const matchedRows = [];
    $$("tr", $("#episode-body")).forEach(function mergeRow(row) {
      const current = episodeRowObject(row);
      const matchIndex = episodes.findIndex(function findMatch(episode, index) {
        return !used.has(index) && metadataEpisodeMatches(current, episode);
      });
      if (matchIndex < 0) return;
      used.add(matchIndex);
      matchedRows.push(episodes[matchIndex]);
      setEpisodeRowValues(row, episodes[matchIndex], { fillOnlyBlank: true });
    });
    return matchedRows;
  }

  function metadataEpisodeMatches(current, episode) {
    const currentSeason = cleanText(current.seasonNumber);
    const episodeSeason = cleanText(episode.seasonNumber);
    const currentEpisode = cleanText(current.episodeNumber);
    const episodeNumber = cleanText(episode.episodeNumber);
    const currentSku = cleanText(current.episodeSku);
    const episodeSku = cleanText(episode.episodeSku);
    if (currentSku && episodeSku && currentSku === episodeSku) return true;
    return currentSeason && episodeSeason && currentSeason === episodeSeason && currentEpisode && episodeNumber && currentEpisode === episodeNumber;
  }

  function episodeRowsAreBlank() {
    const rows = readEpisodeRows();
    return !rows.length || rows.every(function isBlank(row) {
      return Object.keys(row).every(function blankField(key) {
        return !cleanText(row[key]);
      });
    });
  }

  function episodeRowObject(row) {
    const out = {};
    $$("[data-episode-field]", row).forEach(function collect(input) {
      out[input.dataset.episodeField] = input.value.trim();
    });
    return out;
  }

  function setEpisodeRowValues(row, values, options) {
    const opts = options || {};
    setMetadataDateFlags(row, values);
    const overwriteFields = opts.overwriteFields || [];
    Object.entries(values || {}).forEach(function setValue(entry) {
      const input = $('[data-episode-field="' + entry[0] + '"]', row);
      if (!input || entry[1] === undefined || entry[1] === null) return;
      const shouldOverwrite = overwriteFields.indexOf(entry[0]) >= 0;
      if (opts.fillOnlyBlank && !shouldOverwrite && cleanText(input.value)) return;
      input.value = isDateInput(input) ? (Core.coerceToYmd(entry[1]) || entry[1]) : entry[1];
    });
  }

  function fillForm(form, values, options) {
    const opts = options || {};
    const overwriteFields = opts.overwriteFields || [];
    Object.entries(values || {}).forEach(function setValue(entry) {
      if (entry[0] === "episodes") return;
      const field = $('[name="' + entry[0] + '"]', form);
      if (field && entry[1] !== undefined && entry[1] !== null) {
        const shouldOverwrite = overwriteFields.indexOf(entry[0]) >= 0;
        if (opts.fillOnlyBlank && !shouldOverwrite && cleanText(field.value)) return;
        field.value = isDateInput(field) ? (Core.coerceToYmd(entry[1]) || entry[1]) : entry[1];
        if (isDateInput(field)) syncDatePickerFromInput(field);
      }
    });
  }

  function selectLikelyAvailSheet(workbook) {
    for (let i = 0; i < workbook.SheetNames.length; i += 1) {
      const name = workbook.SheetNames[i];
      const rows = sheetToMatrix(workbook.Sheets[name]);
      try {
        Core.inspectMatrix(rows);
        $("#convert-sheet").value = name;
        return;
      } catch (err) {
        // Try the next sheet.
      }
    }
    if (workbook.SheetNames.length) $("#convert-sheet").value = workbook.SheetNames[0];
  }

  function matrixForConversion() {
    if (convertWorkbook) {
      const sheetName = $("#convert-sheet").value || convertWorkbook.SheetNames[0];
      return sheetToMatrix(convertWorkbook.Sheets[sheetName]);
    }

    const pasted = $("#convert-paste").value.trim();
    if (!pasted) throw new Error("Choose an avails file or paste avails rows.");
    return parseTextMatrix(pasted);
  }

  function sheetToMatrix(sheet, range) {
    return XLSX.utils.sheet_to_json(sheet, {
      range,
      header: 1,
      raw: false,
      blankrows: true,
      defval: ""
    });
  }

  function parseTextMatrix(text) {
    const workbook = XLSX.read(text, { type: "string", raw: false });
    const name = workbook.SheetNames[0];
    return XLSX.utils.sheet_to_json(workbook.Sheets[name], {
      header: 1,
      raw: false,
      blankrows: true,
      defval: ""
    });
  }

  function downloadWorkbook(sheets, filename) {
    const workbook = XLSX.utils.book_new();
    sheets.forEach(function appendSheet(sheetDef) {
      const worksheet = XLSX.utils.aoa_to_sheet(sheetDef.rows);
      worksheet["!cols"] = Core.suggestColumnWidths(sheetDef.rows);
      worksheet["!rows"] = [{ hpt: 20 }, { hpt: 20 }, { hpt: 18 }];
      XLSX.utils.book_append_sheet(workbook, worksheet, safeSheetName(sheetDef.sheetName));
    });
    const nativeSave = nativeMessageHandler("saveWorkbook");
    if (nativeSave) {
      nativeSave.postMessage({
        filename,
        base64: XLSX.write(workbook, { type: "base64", bookType: "xlsx" })
      });
      return;
    }
    XLSX.writeFile(workbook, filename, { bookType: "xlsx" });
  }

  function showPreview(key, sheet) {
    previewSheets[key] = sheet;
    renderPreview($("#" + key + "-preview"), sheet.rows);
    updateCopyButtons(key);
  }

  function renderPreview(container, rows) {
    container.replaceChildren();
    if (!rows || !rows.length) return;

    const table = document.createElement("table");
    const body = document.createElement("tbody");
    const width = rows.reduce(function maxWidth(max, row) {
      return Math.max(max, row.length);
    }, 0);
    table.style.minWidth = Math.max(1040, width * 126) + "px";
    rows.forEach(function addRow(row, rowIndex) {
      const tr = document.createElement("tr");
      row.forEach(function addCell(cell, index) {
        const tag = rowIndex < 2 ? "th" : "td";
        const el = document.createElement(tag);
        el.textContent = cell === null || cell === undefined ? "" : String(cell);
        if (index === 0) el.classList.add("first-col");
        tr.append(el);
      });
      body.append(tr);
    });
    table.append(body);
    container.append(table);
  }

  function copySheetRows(sheet, withHeaders) {
    if (!sheet || !sheet.rows || !sheet.rows.length) throw new Error("Nothing to copy yet.");
    const rows = withHeaders ? sheet.rows : sheet.rows.slice(3);
    if (!rows.length) throw new Error("Nothing to copy yet.");
    const text = rowsToTsv(rows);
    const nativeCopy = nativeMessageHandler("copyText");
    if (nativeCopy) {
      nativeCopy.postMessage({ text });
      return Promise.resolve();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function fallbackClipboard() {
        fallbackCopyText(text);
      });
    }
    fallbackCopyText(text);
    return Promise.resolve();
  }

  function nativeMessageHandler(name) {
    const desktop = window.ultimateAvailDesktop;
    if (desktop && typeof desktop[name] === "function") {
      return { postMessage: desktop[name] };
    }
    const handlers = window.webkit && window.webkit.messageHandlers;
    return handlers && handlers[name] ? handlers[name] : null;
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.append(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    if (!ok) throw new Error("Copy failed.");
  }

  function rowsToTsv(rows) {
    return rows.map(function rowToLine(row) {
      return row.map(function cellToText(cell) {
        return String(cell === null || cell === undefined ? "" : cell).replace(/\t/g, " ").replace(/\r?\n/g, " ");
      }).join("\t");
    }).join("\n");
  }

  function updateCopyButtons(key) {
    const hasRows = !!(previewSheets[key] && previewSheets[key].rows && previewSheets[key].rows.length);
    $$('[data-copy-preview="' + key + '"]').forEach(function updateButton(button) {
      button.disabled = !hasRows;
    });
  }

  function fileName(target, title) {
    return Core.availFileName(target, title);
  }

  function baseFileName(value) {
    return String(value || "").replace(/\.[^.\\/]+$/, "");
  }

  function cleanText(value) {
    return String(value === null || value === undefined ? "" : value).trim();
  }

  function matchText(value) {
    return cleanText(value).toLowerCase().replace(/[^a-z0-9]+/g, "");
  }

  function titleFromSheet(sheet) {
    const fields = sheet.rows[1] || [];
    const dataRow = (sheet.rows || []).slice(3).find(function findDataRow(row) {
      return row && row.some(function hasValue(cell) { return String(cell || "").trim(); });
    }) || [];
    const candidates = sheet.workType === "Episode"
      ? ["SeriesTitleInternalAlias", "SeriesTitleDisplayUnlimited", "SeriesID"]
      : ["TitleInternalAlias", "TitleDisplayUnlimited", "ALID"];
    for (let i = 0; i < candidates.length; i += 1) {
      const idx = fields.indexOf(candidates[i]);
      if (idx >= 0 && dataRow[idx]) return String(dataRow[idx]).trim();
    }
    return "";
  }

  function safeSheetName(name) {
    return String(name || "Avails").replace(/[\\/?*[\]:]/g, " ").slice(0, 31) || "Avails";
  }

  function targetLabel(target) {
    return target === "youtube" ? "YouTube" : "Standard EMA";
  }

  function setStatus(area, message, kind) {
    const el = $("#" + area + "-status");
    if (!el) return;
    el.textContent = message || "";
    el.classList.toggle("error", kind === "error");
    el.classList.toggle("ok", kind === "ok");
    el.classList.toggle("warning", kind === "warning");
  }
})();
