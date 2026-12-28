(function initUltimateAvailMaker(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  root.UltimateAvailMaker = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function buildApi() {
  "use strict";

  const VERSION = "V1_20";
  const VERSION_LABEL = "V1.20";
  const NY_TZ = "America/New_York";
  const YT_END_MAX_YMD = "2036-01-02";

  const STANDARD_MOVIE_FIELDS = [
    "DisplayName", "Licensee", "AssetLanguage", "Territory", "TerritoryExclusion",
    "WorkType", "EntryType", "TitleInternalAlias", "TitleDisplayUnlimited",
    "LocalizationType", "CompanyDisplayCredit", "GroupIdentity", "Director",
    "LicenseType", "LicenseRightsDescription", "FormatProfile", "HDR", "WCG",
    "HFR", "NGAudio", "Start", "StartLag", "End", "EndLag", "WindowDuration",
    "PriceType", "PriceValue", "PriceCurrency", "SRP", "Description", "Download",
    "OtherTerms", "OtherInstructions", "TitleID", "EditID", "AltID", "ContentID",
    "AvailID", "UV_ID", "DMA_ID", "ReportingID", "Metadata", "ALID",
    "SuppressionLiftDate", "SpecialPreOrderFulfillDate", "AnnounceDate",
    "ReleaseYear", "ReleaseHistoryOriginal", "ReleaseHistoryPhysicalHV",
    "ExceptionFlag", "RatingSystem", "RatingValue", "RatingReason", "RentalDuration",
    "WatchDuration", "CaptionIncluded", "CaptionExemption", "Any", "ContractID",
    "TitleStatus", "Exclusive", "ExclusiveAttributes", "BrandingRights",
    "BrandingRightsAttributes", "ServiceProvider", "TotalRunTime", "HoldbackLanguage",
    "AllowedLanguages", "RequiredFulfillmentLanguages", "BundleALIDs", "RetailerID1",
    "RetailerID2", "RetailerID3", "RetailerSpare1", "RetailerSpare2",
    "RetailerSpare3", ""
  ];

  const STANDARD_MOVIE_GROUPS = [
    "Avail", "Avail", "AvailTrans", "AvailTrans", "AvailTrans", "AvailAsset",
    "Disposition", "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "AvailMetadata", "AvailMetadata", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailAsset",
    "AvailAsset", "Avail", "Avail", "Avail", "Avail", "AvailAsset", "Avail",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailMetadata", "AvailMetadata",
    "AvailMetadata", "Avail", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "AvailTrans", "AvailTrans", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailTrans", "Avail", "AvailMetadata", "AvailTrans", "AvailTrans",
    "AvailTrans", "Avail", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "Avail", "Avail", "Avail", ""
  ];

  const STANDARD_TV_FIELDS = [
    "DisplayName", "Licensee", "AssetLanguage", "Territory", "TerritoryExclusion",
    "WorkType", "EntryType", "SeriesTitleInternalAlias", "SeriesTitleDisplayUnlimited",
    "SeasonNumber", "DistributionNumber", "EpisodeNumber", "LocalizationType",
    "EpisodeTitleInternalAlias", "EpisodeTitleDisplayUnlimited", "SeasonTitleInternalAlias",
    "SeasonTitleDisplayUnlimited", "EpisodeCount", "SeasonCount", "SeriesID", "SeasonID",
    "EpisodeTitleID", "EpisodeID", "SeriesAltID", "SeasonAltID", "EpisodeAltID",
    "ALID", "CompanyDisplayCredit", "GroupIdentity", "Director", "LicenseType",
    "LicenseRightsDescription", "FormatProfile", "HDR", "WCG", "HFR", "NGAudio",
    "Start", "StartLag", "End", "EndLag", "WindowDuration", "SpecialPreOrderFulfillDate",
    "PriceType", "PriceValue", "PriceCurrency", "SRP", "Description", "Download",
    "OtherTerms", "OtherInstructions", "SeriesContentID", "SeasonContentID",
    "EpisodeContentID", "AvailID", "UV_ID", "DMA_ID", "ReportingID", "Metadata",
    "SuppressionLiftDate", "AnnounceDate", "ReleaseYear", "ReleaseHistoryOriginal",
    "ReleaseHistoryPhysicalHV", "ExceptionFlag", "RatingSystem", "RatingValue",
    "RatingReason", "RentalDuration", "WatchDuration", "FixedEndDate", "CaptionIncluded",
    "CaptionExemption", "Any", "ContractID", "TitleStatus", "Exclusive",
    "ExclusiveAttributes", "BrandingRights", "BrandingRightsAttributes", "ServiceProvider",
    "TotalRunTime", "HoldbackLanguage", "AllowedLanguages", "RequiredFulfillmentLanguages",
    "RetailerEpisodeID1", "RetailerEpisodeID2", "RetailerSeasonID", "RetailerSeriesID",
    "RetailerSpare1", "RetailerSpare2", "RetailerSpare3"
  ];

  const STANDARD_TV_GROUPS = [
    "Avail", "Avail", "AvailTrans", "AvailTrans", "AvailTrans", "AvailAsset",
    "Disposition", "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "Avail", "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailAsset", "AvailAsset", "AvailAsset", "Avail",
    "Avail", "Avail", "Avail", "AvailAsset", "AvailTrans", "AvailTrans",
    "AvailMetadata", "AvailMetadata", "AvailMetadata", "Avail", "AvailMetadata",
    "AvailMetadata", "AvailMetadata", "AvailTrans", "AvailTrans", "AvailTrans",
    "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailTrans", "AvailTrans",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "Avail", "AvailMetadata",
    "AvailTrans", "AvailTrans", "AvailTrans", "AvailMetadata", "AvailMetadata",
    "AvailMetadata", "Avail", "Avail", "Avail", "Avail"
  ];

  const YOUTUBE_MOVIE_FIELDS = pad([
    "ALID", "DisplayName", "Territory", "WorkType", "EntryType", "TitleInternalAlias",
    "RetailerID1", "LicenseRightsDescription", "Start", "End", "CaptionIncluded", "PackageAssetId"
  ], 92, "");

  const YOUTUBE_MOVIE_GROUPS = pad([
    "Avail", "Avail", "AvailTrans", "AvailAsset", "Disposition", "AvailMetadata",
    "AvailMetadata", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "CableLabsMetadata"
  ], 92, "");

  const YOUTUBE_TV_FIELDS = pad([
    "ALID", "DisplayName", "Territory", "WorkType", "EntryType", "SeriesTitleInternalAlias",
    "SeasonNumber", "EpisodeNumber", "EpisodeTitleInternalAlias", "SeriesID",
    "RetailerEpisodeID1", "RetailerSeriesID", "LicenseRightsDescription", "Start", "End",
    "CaptionIncluded", "PackageAssetId"
  ], 92, "");

  const YOUTUBE_TV_GROUPS = pad([
    "Avail", "Avail", "AvailTrans", "AvailAsset", "Disposition", "AvailMetadata",
    "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata", "AvailMetadata",
    "AvailMetadata", "AvailTrans", "AvailTrans", "AvailTrans", "AvailTrans", "CableLabsMetadata"
  ], 92, "");

  const TEMPLATES = {
    standard: {
      Movie: template("Movie", STANDARD_MOVIE_GROUPS, STANDARD_MOVIE_FIELDS, 77),
      Episode: template("TV", STANDARD_TV_GROUPS, STANDARD_TV_FIELDS, 92)
    },
    youtube: {
      Movie: template("Movies", YOUTUBE_MOVIE_GROUPS, YOUTUBE_MOVIE_FIELDS, 92),
      Episode: template("TV", YOUTUBE_TV_GROUPS, YOUTUBE_TV_FIELDS, 92)
    }
  };

  const WHATSON_HEADER_HINTS = [
    "contenttype", "titlevod", "titleseries", "titleepisode", "idsku", "idskucvp",
    "vodidsku", "vodseriesidsku", "vodseasonidsku", "parentseries", "title",
    "season", "episode", "episodenumber", "episodeairorder", "externalreference"
  ];

  const METADATA_HEADER_HINTS = [
    "type", "title", "series", "season", "episode", "premieredate", "pfpremieredate",
    "vodstartdate", "termenddate", "newsku", "seasonnum", "episodenum"
  ];

  const WHATSON_EPISODE_FIELDS = ["episodeAirOrder", "episodeNumber", "episode", "Episode #"];

  function template(sheetName, groupRow, fieldRow, width) {
    const fields = pad(fieldRow, width, "");
    return {
      sheetName,
      width,
      groupRow: pad(groupRow, width, ""),
      fieldRow: fields,
      blankRow: new Array(width).fill(""),
      fieldIndex: buildFieldIndex(fields)
    };
  }

  function buildFieldIndex(fields) {
    const index = {};
    fields.forEach(function addField(name, idx) {
      const key = clean(name);
      if (key && index[key] === undefined) index[key] = idx;
    });
    return index;
  }

  function pad(row, width, fillValue) {
    const out = new Array(width).fill(fillValue);
    for (let i = 0; i < Math.min(width, row.length); i += 1) out[i] = row[i];
    return out;
  }

  function clean(value) {
    return String(value === null || value === undefined ? "" : value).trim();
  }

  function canonicalTarget(target) {
    const key = clean(target).toLowerCase();
    if (key === "standard" || key === "ema" || key === "amazon") return "standard";
    if (key === "youtube" || key === "yt") return "youtube";
    throw new Error("Unknown target: " + target);
  }

  function getTemplate(target, workType) {
    const targetKey = canonicalTarget(target);
    const type = workType === "Episode" ? "Episode" : "Movie";
    return TEMPLATES[targetKey][type];
  }

  function headersFor(tmpl) {
    return [
      tmpl.groupRow.slice(),
      tmpl.fieldRow.slice(),
      tmpl.blankRow.slice()
    ];
  }

  function makeRow(tmpl, values) {
    const row = new Array(tmpl.width).fill("");
    Object.keys(values).forEach(function setField(fieldName) {
      const idx = tmpl.fieldIndex[fieldName];
      if (idx !== undefined) row[idx] = values[fieldName];
    });
    return row;
  }

  function buildMovieSheet(input, target) {
    const targetKey = canonicalTarget(target);
    const movies = normalizeMovies(input || {});
    const tmpl = getTemplate(targetKey, "Movie");
    const rows = headersFor(tmpl);

    movies.forEach(function addMovie(movie) {
      const values = targetKey === "standard"
        ? standardMovieValues(movie.title, movie.sku, movie.startDate, movie.endDate, movie.gracenoteId)
        : youtubeMovieValues(movie.title, movie.sku, movie.startDate, movie.endDate, movie.gracenoteId);
      rows.push(makeRow(tmpl, values));
    });

    return {
      sheetName: tmpl.sheetName,
      target: targetKey,
      workType: "Movie",
      rows
    };
  }

  function buildTvSheet(input, target) {
    const targetKey = canonicalTarget(target);
    const seriesName = required(input.seriesName, "Series name");
    const seriesSku = required(input.seriesSku, "Series SKU");
    const fallbackSeasonSku = clean(input.seasonSku);
    const fallbackSeasonNumber = clean(input.seasonNumber);
    const start = coerceToYmd(input.startDate);
    const end = coerceToYmd(input.endDate);
    const gracenoteShowId = clean(input.gracenoteShowId);
    const episodes = normalizeEpisodes(input.episodes || [], start, end, fallbackSeasonNumber, fallbackSeasonSku);
    const tmpl = getTemplate(targetKey, "Episode");
    const rows = headersFor(tmpl);

    episodes.forEach(function addEpisode(ep) {
      const values = targetKey === "standard"
        ? standardTvValues(seriesName, seriesSku, ep, gracenoteShowId)
        : youtubeTvValues(seriesName, seriesSku, ep, gracenoteShowId);
      rows.push(makeRow(tmpl, values));
    });

    return {
      sheetName: tmpl.sheetName,
      target: targetKey,
      workType: "Episode",
      rows
    };
  }

  function standardMovieValues(title, sku, start, end, gracenoteId) {
    return {
      DisplayName: "pureflix",
      Territory: "US",
      WorkType: "Movie",
      EntryType: "Full Extract",
      TitleInternalAlias: title,
      TitleDisplayUnlimited: title,
      GroupIdentity: "pureflixus1",
      LicenseType: "SVOD",
      LicenseRightsDescription: "SWP",
      FormatProfile: "HD",
      Start: start,
      End: end,
      PriceType: "Category",
      PriceValue: "Sub",
      Download: "FALSE",
      AltID: sku,
      ContentID: sku,
      ALID: sku,
      CaptionIncluded: "Yes",
      RetailerID1: gracenoteId
    };
  }

  function youtubeMovieValues(title, sku, start, end, gracenoteId) {
    return {
      ALID: sku,
      DisplayName: "pureflix.com",
      Territory: "US",
      WorkType: "Movie",
      EntryType: "Full Extract",
      TitleInternalAlias: title,
      RetailerID1: gracenoteId,
      LicenseRightsDescription: "Library",
      Start: amazonDateToIsoStart(start),
      End: clampYoutubeEnd(amazonDateToIsoEnd(end)),
      CaptionIncluded: "Yes",
      PackageAssetId: ""
    };
  }

  function standardTvValues(seriesName, seriesSku, episode, gracenoteShowId) {
    return {
      DisplayName: "pureflix",
      Territory: "US",
      WorkType: "Episode",
      EntryType: "Full Extract",
      SeriesTitleInternalAlias: seriesName,
      SeriesTitleDisplayUnlimited: seriesName,
      SeasonNumber: episode.seasonNumber,
      EpisodeNumber: episode.episodeNumber,
      EpisodeTitleInternalAlias: episode.episodeName,
      EpisodeTitleDisplayUnlimited: episode.episodeName,
      SeriesAltID: seriesSku,
      SeasonAltID: episode.seasonSku,
      EpisodeAltID: episode.episodeSku,
      ALID: episode.episodeSku,
      GroupIdentity: "pureflixus1",
      LicenseType: "SVOD",
      LicenseRightsDescription: "SWP",
      FormatProfile: "HD",
      Start: episode.startDate,
      End: episode.endDate,
      PriceType: "Category",
      PriceValue: "Sub",
      Download: "FALSE",
      SeriesContentID: seriesSku,
      SeasonContentID: episode.seasonSku,
      EpisodeContentID: episode.episodeSku,
      CaptionIncluded: "Yes",
      RetailerEpisodeID1: episode.gracenoteEpisodeId,
      RetailerSeriesID: gracenoteShowId
    };
  }

  function youtubeTvValues(seriesName, seriesSku, episode, gracenoteShowId) {
    return {
      ALID: episode.episodeSku,
      DisplayName: "pureflix.com",
      Territory: "US",
      WorkType: "Episode",
      EntryType: "Full Extract",
      SeriesTitleInternalAlias: seriesName,
      SeasonNumber: episode.seasonNumber,
      EpisodeNumber: episode.episodeNumber,
      EpisodeTitleInternalAlias: episode.episodeName,
      SeriesID: seriesSku,
      RetailerEpisodeID1: episode.gracenoteEpisodeId,
      RetailerSeriesID: gracenoteShowId,
      LicenseRightsDescription: "Library",
      Start: amazonDateToIsoStart(episode.startDate),
      End: clampYoutubeEnd(amazonDateToIsoEnd(episode.endDate)),
      CaptionIncluded: "Yes",
      PackageAssetId: ""
    };
  }

  function required(value, label) {
    const out = clean(value);
    if (!out) throw new Error(label + " is required.");
    return out;
  }

  function normalizeMovies(input) {
    const fallbackStart = optionalYmd(input.startDate, "Start date");
    const fallbackEnd = optionalYmd(input.endDate, "End date");
    const fallbackGracenoteId = clean(input.gracenoteId);
    const rawMovies = Array.isArray(input.movies) ? input.movies : [];
    const movies = rawMovies
      .map(function normalizeMovie(movie, idx) {
        const rowName = "Movie row " + (idx + 1);
        return {
          title: clean(movie.title),
          sku: clean(movie.sku),
          gracenoteId: clean(movie.gracenoteId) || fallbackGracenoteId,
          startDate: optionalYmd(movie.startDate, rowName + " start date") || (movie.startDateNeedsInput ? "" : fallbackStart),
          endDate: optionalYmd(movie.endDate, rowName + " end date") || (movie.endDateNeedsInput ? "" : fallbackEnd)
        };
      })
      .filter(movieHasData);

    if (!movies.length) {
      movies.push({
        title: clean(input.title),
        sku: clean(input.sku),
        gracenoteId: fallbackGracenoteId,
        startDate: fallbackStart,
        endDate: fallbackEnd
      });
    }

    movies.forEach(function validateMovie(movie, idx) {
      const rowName = movies.length > 1 ? "Movie row " + (idx + 1) : "";
      if (!movie.title) throw new Error(rowName ? rowName + " needs a title." : "Title is required.");
      if (!movie.sku) throw new Error(rowName ? rowName + " needs a SKU." : "SKU is required.");
      if (!movie.startDate) throw new Error(rowName ? rowName + " needs a start date." : "Start date must be a valid date.");
      if (!movie.endDate) throw new Error(rowName ? rowName + " needs an end date." : "End date must be a valid date.");
    });

    return movies;
  }

  function movieHasData(movie) {
    return !!(movie.title || movie.sku || movie.gracenoteId || movie.startDate || movie.endDate);
  }

  function normalizeEpisodes(episodes, fallbackStart, fallbackEnd, fallbackSeasonNumber, fallbackSeasonSku) {
    const out = episodes
      .map(function normalizeEpisode(ep) {
        const seasonNumber = clean(ep.seasonNumber) || fallbackSeasonNumber;
        return {
          seasonNumber,
          seasonSku: clean(ep.seasonSku) || (seasonNumber === fallbackSeasonNumber ? fallbackSeasonSku : ""),
          episodeNumber: clean(ep.episodeNumber),
          episodeName: clean(ep.episodeName),
          episodeSku: clean(ep.episodeSku),
          gracenoteEpisodeId: clean(ep.gracenoteEpisodeId),
          startDate: coerceToYmd(ep.startDate) || (ep.startDateNeedsInput ? "" : fallbackStart),
          endDate: coerceToYmd(ep.endDate) || (ep.endDateNeedsInput ? "" : fallbackEnd)
        };
      })
      .filter(function keepEpisode(ep) {
        return ep.episodeNumber || ep.episodeName || ep.episodeSku || ep.gracenoteEpisodeId || ep.startDate || ep.endDate;
      });

    if (!out.length) throw new Error("At least one episode is required.");
    out.forEach(function validateEpisode(ep, idx) {
      const rowName = "Episode row " + (idx + 1);
      if (!ep.seasonNumber) throw new Error(rowName + " needs a season number.");
      if (!ep.seasonSku) throw new Error(rowName + " needs a season SKU.");
      if (!ep.episodeNumber) throw new Error(rowName + " needs an episode number.");
      if (!ep.episodeName) throw new Error(rowName + " needs an episode name.");
      if (!ep.episodeSku) throw new Error(rowName + " needs an episode SKU.");
      if (!ep.startDate) throw new Error(rowName + " needs a start date.");
      if (!ep.endDate) throw new Error(rowName + " needs an end date.");
    });
    return out;
  }

  function normalizeYmd(value, label) {
    const ymd = coerceToYmd(value);
    if (!ymd) throw new Error(label + " must be a valid date.");
    return ymd;
  }

  function optionalYmd(value, label) {
    const raw = clean(value);
    if (!raw) return "";
    const ymd = coerceToYmd(raw);
    if (!ymd) throw new Error(label + " must be a valid date.");
    return ymd;
  }

  function coerceToYmd(value, strict = false) {
    if (value instanceof Date && !Number.isNaN(value.getTime())) return formatYmdInTimeZone(value, NY_TZ);
    const s = clean(value);
    if (!s) return "";
    if (/\btbd\b/i.test(s)) return "";
    const ymdMatch = s.match(strict
      ? /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/
      : /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (ymdMatch) return ymdFromParts(ymdMatch[1], ymdMatch[2], ymdMatch[3]);
    const mdyMatch = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    if (mdyMatch) return ymdFromParts(mdyMatch[3], mdyMatch[1], mdyMatch[2]);
    const shortMdyMatch = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2})$/);
    if (shortMdyMatch) return ymdFromParts(2000 + Number(shortMdyMatch[3]), shortMdyMatch[1], shortMdyMatch[2]);
    const writtenMatch = s.match(/^([a-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?[,]?\s+(\d{4})$/i);
    if (writtenMatch) {
      const month = monthNumber(writtenMatch[1], strict);
      if (month) return ymdFromParts(writtenMatch[3], month, writtenMatch[2]);
    }
    if (strict) return "";
    const parsed = new Date(s);
    if (!Number.isNaN(parsed.getTime())) return formatYmdInTimeZone(parsed, NY_TZ);
    return "";
  }

  function ymdFromParts(yearValue, monthValue, dayValue) {
    const year = Number(yearValue);
    const month = Number(monthValue);
    const day = Number(dayValue);
    if (!year || month < 1 || month > 12 || day < 1 || day > 31) return "";
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return "";
    return String(year).padStart(4, "0") + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0");
  }

  function monthNumber(value, strict) {
    if (strict && !/^(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|jun(e)?|jul(y)?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)$/i.test(value)) return 0;
    const key = clean(value).toLowerCase().slice(0, 3);
    const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    const index = months.indexOf(key);
    return index >= 0 ? index + 1 : 0;
  }

  function amazonDateToIsoStart(value) {
    const ymd = coerceToYmd(value);
    if (!ymd) return "";
    const parts = parseYmd(ymd);
    return zonedTimeToUtc(parts.year, parts.month, parts.day, 0, 0, 0, NY_TZ).toISOString().replace(".000Z", "Z");
  }

  function amazonDateToIsoEnd(value) {
    const ymd = coerceToYmd(value);
    if (!ymd) return "";
    const parts = parseYmd(ymd);
    return zonedTimeToUtc(parts.year, parts.month, parts.day, 23, 59, 59, NY_TZ).toISOString().replace(".000Z", "Z");
  }

  function isoToAmazonDate(value) {
    if (value instanceof Date && !Number.isNaN(value.getTime())) return formatYmdInTimeZone(value, NY_TZ);
    const s = clean(value);
    if (!s) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const parsed = new Date(s);
    if (!Number.isNaN(parsed.getTime())) return formatYmdInTimeZone(parsed, NY_TZ);
    return coerceToYmd(s);
  }

  function clampYoutubeEnd(isoValue) {
    const s = clean(isoValue);
    if (s.length < 10) return isoValue;
    const ymd = s.slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(ymd) && ymd > YT_END_MAX_YMD) {
      return amazonDateToIsoEnd(YT_END_MAX_YMD);
    }
    return isoValue;
  }

  function parseYmd(ymd) {
    const match = clean(ymd).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) throw new Error("Invalid date: " + ymd);
    return {
      year: Number(match[1]),
      month: Number(match[2]),
      day: Number(match[3])
    };
  }

  function zonedTimeToUtc(year, month, day, hour, minute, second, timeZone) {
    const targetMs = Date.UTC(year, month - 1, day, hour, minute, second);
    let utcMs = targetMs;
    for (let i = 0; i < 4; i += 1) {
      const parts = timeZoneParts(new Date(utcMs), timeZone);
      const asUtcMs = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
      const offsetMs = asUtcMs - utcMs;
      const nextUtcMs = targetMs - offsetMs;
      if (nextUtcMs === utcMs) break;
      utcMs = nextUtcMs;
    }
    return new Date(utcMs);
  }

  function timeZoneParts(date, timeZone) {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });
    const raw = {};
    formatter.formatToParts(date).forEach(function collect(part) {
      if (part.type !== "literal") raw[part.type] = part.value;
    });
    return {
      year: Number(raw.year),
      month: Number(raw.month),
      day: Number(raw.day),
      hour: Number(raw.hour),
      minute: Number(raw.minute),
      second: Number(raw.second)
    };
  }

  function formatYmdInTimeZone(date, timeZone) {
    const parts = timeZoneParts(date, timeZone);
    return [
      String(parts.year).padStart(4, "0"),
      String(parts.month).padStart(2, "0"),
      String(parts.day).padStart(2, "0")
    ].join("-");
  }

  function inspectMatrix(matrix) {
    const values = normalizeMatrix(matrix);
    if (!values.length) throw new Error("Sheet is empty.");
    const source = detectSource(values);
    const workType = detectWorkType(values);
    return { source, workType };
  }

  function convertMatrix(matrix, target) {
    const values = normalizeMatrix(matrix);
    if (!values.length) throw new Error("Sheet is empty.");
    const targetKey = canonicalTarget(target);
    const source = detectSource(values);
    const workType = detectWorkType(values);
    const tmpl = getTemplate(targetKey, workType);
    const inputFieldRow = values[1] || [];
    const inputFieldIndex = buildFieldIndex(inputFieldRow);
    const out = headersFor(tmpl);

    for (let r = firstDataRow(values); r < values.length; r += 1) {
      const row = values[r] || [];
      if (isRowBlank(row)) continue;
      const outRow = new Array(tmpl.width).fill("");

      Object.keys(tmpl.fieldIndex).forEach(function copyNamed(fieldName) {
        const inIdx = inputFieldIndex[fieldName];
        const outIdx = tmpl.fieldIndex[fieldName];
        if (inIdx !== undefined && outIdx !== undefined) outRow[outIdx] = valueAt(row, inIdx);
      });

      mapDates(row, inputFieldIndex, outRow, tmpl.fieldIndex, source, targetKey);
      applyTargetOverrides(row, inputFieldIndex, outRow, tmpl.fieldIndex, workType, source, targetKey);
      out.push(outRow);
    }

    return {
      source,
      target: targetKey,
      workType,
      sheetName: tmpl.sheetName,
      rows: out
    };
  }

  function normalizeMatrix(matrix) {
    return (matrix || []).map(function normalizeRow(row) {
      return Array.isArray(row) ? row.map(function normalizeCell(cell) {
        return cell === null || cell === undefined ? "" : cell;
      }) : [];
    });
  }

  function detectSource(values) {
    const fieldRow = values[1] || [];
    const fields = fieldRow.map(clean);
    const has = function hasField(name) { return fields.indexOf(name) >= 0; };
    if (has("PackageAssetId")) return "youtube";
    if (has("AltID") || has("ContentID") || has("SeriesAltID") || has("EpisodeAltID")) return "standard";
    if (has("LicenseType") || has("FormatProfile") || has("GroupIdentity")) return "standard";
    if (has("ALID") && fields.length <= 20) return "youtube";
    return has("ALID") ? "youtube" : "standard";
  }

  function detectWorkType(values) {
    const fieldIndex = buildFieldIndex(values[1] || []);
    const workTypeCol = fieldIndex.WorkType;
    if (workTypeCol === undefined) throw new Error("Could not find WorkType column.");
    const row = values[firstDataRow(values)] || [];
    const workType = clean(row[workTypeCol]);
    if (workType !== "Movie" && workType !== "Episode") {
      throw new Error("WorkType must be Movie or Episode in the first data row.");
    }
    return workType;
  }

  function firstDataRow(values) {
    for (let i = 2; i < values.length; i += 1) {
      if (!isRowBlank(values[i])) return i;
    }
    return 2;
  }

  function isRowBlank(row) {
    return !row || row.every(function blank(cell) { return clean(cell) === ""; });
  }

  function valueAt(row, index) {
    return row[index] === null || row[index] === undefined ? "" : row[index];
  }

  function mapDates(row, inFieldIndex, outRow, outFieldIndex, source, target) {
    if (inFieldIndex.Start !== undefined && outFieldIndex.Start !== undefined) {
      const startValue = valueAt(row, inFieldIndex.Start);
      outRow[outFieldIndex.Start] = source === "youtube" && target === "standard"
        ? isoToAmazonDate(startValue)
        : source === "standard" && target === "youtube"
          ? amazonDateToIsoStart(startValue)
          : startValue;
    }

    if (inFieldIndex.End !== undefined && outFieldIndex.End !== undefined) {
      const endValue = valueAt(row, inFieldIndex.End);
      outRow[outFieldIndex.End] = source === "youtube" && target === "standard"
        ? isoToAmazonDate(endValue)
        : source === "standard" && target === "youtube"
          ? clampYoutubeEnd(amazonDateToIsoEnd(endValue))
          : endValue;
    }
  }

  function applyTargetOverrides(row, inFieldIndex, outRow, outFieldIndex, workType, source, target) {
    setIfPresent(outRow, outFieldIndex, "LicenseRightsDescription", target === "youtube" ? "Library" : "SWP");
    setIfPresent(outRow, outFieldIndex, "DisplayName", target === "youtube" ? "pureflix.com" : "pureflix");

    if (workType === "Episode") {
      if (source === "standard" && target === "youtube") {
        const series = firstInput(row, inFieldIndex, ["SeriesAltID", "SeriesContentID", "SeriesID"]);
        setIfBlank(outRow, outFieldIndex, "SeriesID", series);
      }
      if (source === "youtube" && target === "standard") {
        const series = firstInput(row, inFieldIndex, ["SeriesID"]);
        setIfBlank(outRow, outFieldIndex, "SeriesAltID", series);
        setIfBlank(outRow, outFieldIndex, "SeriesContentID", series);
        const alid = firstInput(row, inFieldIndex, ["ALID"]);
        setIfBlank(outRow, outFieldIndex, "EpisodeAltID", alid);
        setIfBlank(outRow, outFieldIndex, "EpisodeContentID", alid);
      }

      copyIfPresent(row, inFieldIndex, outRow, outFieldIndex, "RetailerEpisodeID1");
      copyIfPresent(row, inFieldIndex, outRow, outFieldIndex, "RetailerSeriesID");
      copyIfPresent(row, inFieldIndex, outRow, outFieldIndex, "RetailerSeasonID");
    } else {
      copyIfPresent(row, inFieldIndex, outRow, outFieldIndex, "RetailerID1");
      if (source === "youtube" && target === "standard") {
        const alid = firstInput(row, inFieldIndex, ["ALID"]);
        setIfBlank(outRow, outFieldIndex, "AltID", alid);
        setIfBlank(outRow, outFieldIndex, "ContentID", alid);
      }
    }

    if (target === "standard") applyStandardDefaults(outRow, outFieldIndex);
    if (target === "youtube") {
      setIfBlank(outRow, outFieldIndex, "CaptionIncluded", "Yes");
      if (outFieldIndex.End !== undefined) outRow[outFieldIndex.End] = clampYoutubeEnd(outRow[outFieldIndex.End]);
      if (outFieldIndex.ALID !== undefined && !clean(outRow[outFieldIndex.ALID])) {
        const fallbackId = firstInput(row, inFieldIndex, ["ALID", "EpisodeAltID", "AltID", "ContentID"]);
        outRow[outFieldIndex.ALID] = fallbackId;
      }
    }
  }

  function applyStandardDefaults(outRow, outFieldIndex) {
    const defaults = {
      GroupIdentity: "pureflixus1",
      LicenseType: "SVOD",
      FormatProfile: "HD",
      PriceType: "Category",
      PriceValue: "Sub",
      Download: "FALSE",
      CaptionIncluded: "Yes",
      Territory: "US"
    };
    Object.keys(defaults).forEach(function applyDefault(fieldName) {
      setIfBlank(outRow, outFieldIndex, fieldName, defaults[fieldName]);
    });

    syncAlias(outRow, outFieldIndex, "TitleInternalAlias", "TitleDisplayUnlimited");
    syncAlias(outRow, outFieldIndex, "SeriesTitleInternalAlias", "SeriesTitleDisplayUnlimited");
    syncAlias(outRow, outFieldIndex, "EpisodeTitleInternalAlias", "EpisodeTitleDisplayUnlimited");
  }

  function syncAlias(outRow, outFieldIndex, sourceField, displayField) {
    const sourceIdx = outFieldIndex[sourceField];
    const displayIdx = outFieldIndex[displayField];
    if (sourceIdx === undefined || displayIdx === undefined) return;
    if (clean(outRow[sourceIdx]) && !clean(outRow[displayIdx])) outRow[displayIdx] = outRow[sourceIdx];
  }

  function setIfPresent(row, fieldIndex, fieldName, value) {
    const idx = fieldIndex[fieldName];
    if (idx !== undefined) row[idx] = value;
  }

  function setIfBlank(row, fieldIndex, fieldName, value) {
    const idx = fieldIndex[fieldName];
    if (idx !== undefined && !clean(row[idx]) && clean(value)) row[idx] = value;
  }

  function copyIfPresent(inRow, inFieldIndex, outRow, outFieldIndex, fieldName) {
    const inIdx = inFieldIndex[fieldName];
    const outIdx = outFieldIndex[fieldName];
    if (inIdx === undefined || outIdx === undefined) return;
    const value = valueAt(inRow, inIdx);
    if (clean(value)) outRow[outIdx] = value;
  }

  function firstInput(row, fieldIndex, names) {
    for (let i = 0; i < names.length; i += 1) {
      const idx = fieldIndex[names[i]];
      if (idx === undefined) continue;
      const value = clean(valueAt(row, idx));
      if (value) return value;
    }
    return "";
  }

  function suggestColumnWidths(rows) {
    const widthCount = Math.max.apply(null, rows.map(function count(row) { return row.length; }));
    const widths = [];
    for (let c = 0; c < widthCount; c += 1) {
      let max = 8;
      for (let r = 0; r < rows.length; r += 1) {
        max = Math.max(max, clean(rows[r][c]).length);
      }
      widths.push({ wch: Math.min(Math.max(max + 2, 10), 34) });
    }
    return widths;
  }

  function availFileName(target, title, dateValue) {
    const targetKey = canonicalTarget(target);
    const stem = compactFileStem(title) || "Avails";
    const prefix = targetKey === "youtube" ? "YT_" : "";
    return prefix + stem + "_Avails_" + localDateStamp(dateValue || new Date()) + "_a.xlsx";
  }

  function compactFileStem(value) {
    return clean(value)
      .replace(/\.[^.\\/]+$/, "")
      .replace(/[^a-z0-9]+/gi, "")
      .slice(0, 80);
  }

  function localDateStamp(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) throw new Error("Invalid date for file name.");
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("_");
  }

  function importWhatsOnMatrix(matrix, { fourDigitEpisodeDigits } = {}) {
    if (fourDigitEpisodeDigits !== undefined && fourDigitEpisodeDigits !== 2 && fourDigitEpisodeDigits !== 3) {
      throw new Error("Choose two or three episode digits for four-digit WhatsOn numbers.");
    }
    const parsed = parseTable(matrix);
    const movieRows = parsed.rows.filter(function isMovie(row) {
      const type = normalizedCell(row, ["contentType", "type", "assetType"]);
      return type === "movie" || type === "program" || (!type && !normalizedCell(row, ["titleSeries", "seriesTitle", "parentSeries"]) && !normalizedCell(row, ["titleEpisode", "episodeTitle"]) && clean(firstCell(row, ["titleVod", "title", "name"])));
    });
    const episodeRows = parsed.rows.filter(function isEpisode(row) {
      const type = normalizedCell(row, ["contentType", "type", "assetType"]);
      return type === "episode" || clean(firstCell(row, ["episodeAirOrder", "episodeNumber"])) || clean(firstCell(row, ["titleEpisode", "episodeTitle"]));
    });
    const seriesRows = parsed.rows.filter(function isSeries(row) {
      const type = normalizedCell(row, ["contentType", "type", "assetType"]);
      return type === "parentseries" || (type === "series" && !clean(firstCell(row, ["seasonNumber", "season"])));
    });
    const seasonRows = parsed.rows.filter(function isSeason(row) {
      const type = normalizedCell(row, ["contentType", "type", "assetType"]);
      return type === "season" || (type === "series" && clean(firstCell(row, ["seasonNumber", "season"])));
    });

    const fourDigitEpisodes = episodeRows.map(whatsOnEpisodeCode).filter(isFourDigitEpisodeCode);
    const tvSeasons = tvSeasonsFromWhatsOnRows(episodeRows, seriesRows, seasonRows, fourDigitEpisodeDigits);

    const movies = movieRows.map(movieFromWhatsOnRow);

    return {
      headerRowIndex: parsed.headerRowIndex,
      movie: movies[0] || null,
      movies,
      tv: tvSeasons[0] || null,
      tvSeasons,
      fourDigitEpisodes,
      counts: {
        rows: parsed.rows.length,
        movies: movieRows.length,
        episodes: episodeRows.length,
        series: seriesRows.length,
        seasons: seasonRows.length
      }
    };
  }

  function importMetadataSmartSheetMatrix(matrix, options) {
    const parsed = parseTable(matrix, METADATA_HEADER_HINTS, "Metadata Smart Sheet", 3);
    const preferredTitle = options && options.preferredTitle;
    const preferredSeriesName = options && options.preferredSeriesName;
    const preferredSeriesSku = options && options.preferredSeriesSku;
    const movieRows = parsed.rows.filter(isMetadataMovieRow);
    const tvRows = parsed.rows.filter(isMetadataTvRow);
    const selectedMovie = selectMetadataMovieRow(movieRows, preferredTitle);
    const movies = movieRows.map(movieFromMetadataRow);
    const selectedTvRows = selectMetadataTvRows(tvRows, preferredSeriesName || preferredTitle, preferredSeriesSku);
    const tvSeasons = selectedTvRows.length ? tvSeasonsFromMetadataRows(selectedTvRows) : [];

    return {
      headerRowIndex: parsed.headerRowIndex,
      movie: selectedMovie ? movieFromMetadataRow(selectedMovie) : null,
      movies,
      tv: tvSeasons[0] || null,
      tvSeasons,
      counts: {
        rows: parsed.rows.length,
        movies: movieRows.length,
        tvRows: tvRows.length,
        episodes: tvRows.filter(isMetadataEpisodeRow).length,
        series: tvRows.filter(isMetadataSeriesLevelRow).length,
        seasons: tvRows.filter(isMetadataSeasonRow).length,
        podcasts: tvRows.filter(function isPodcast(row) { return metadataType(row) === "podcast"; }).length,
        tvShows: tvRows.filter(function isTvShow(row) { return metadataType(row) === "tvshow"; }).length
      }
    };
  }

  function parseTable(matrix, headerHints, sourceLabel, minimumScore) {
    const hints = headerHints || WHATSON_HEADER_HINTS;
    const label = sourceLabel || "WhatsOn-style";
    const threshold = minimumScore || 2;
    const values = normalizeMatrix(matrix);
    if (!values.length) throw new Error("Upload is empty.");
    let bestIndex = -1;
    let bestScore = 0;
    values.forEach(function scoreRow(row, idx) {
      const headers = row.map(normalizeKey);
      let score = 0;
      hints.forEach(function scoreHeader(header) {
        if (headers.indexOf(header) >= 0) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        bestIndex = idx;
      }
    });
    if (bestIndex < 0 || bestScore < threshold) throw new Error("Could not find a " + label + " header row.");

    const header = values[bestIndex].map(normalizeKey);
    const rows = [];
    for (let r = bestIndex + 1; r < values.length; r += 1) {
      const row = values[r] || [];
      if (isRowBlank(row)) continue;
      const obj = { sheetRow: r + 1 };
      for (let c = 0; c < header.length; c += 1) {
        if (!header[c]) continue;
        if (obj[header[c]] === undefined || !clean(obj[header[c]])) obj[header[c]] = valueAt(row, c);
      }
      rows.push(obj);
    }
    if (!rows.length) throw new Error("Upload has headers but no data rows.");
    return { headerRowIndex: bestIndex, rows };
  }

  function metadataType(row) {
    return normalizedCell(row, ["type", "contentType"]);
  }

  function isMetadataMovieRow(row) {
    const type = metadataType(row);
    return type === "movie" || type === "program" || type === "extramovie";
  }

  function isMetadataTvRow(row) {
    return isMetadataSeriesLevelRow(row) || isMetadataSeasonRow(row) || isMetadataEpisodeRow(row);
  }

  function isMetadataSeriesLevelRow(row) {
    const type = metadataType(row);
    return type === "series" || type === "tvshow" || type === "show" || type === "podcast";
  }

  function isMetadataSeasonRow(row) {
    return metadataType(row) === "season";
  }

  function isMetadataEpisodeRow(row) {
    return metadataType(row) === "episode";
  }

  function selectMetadataMovieRow(rows, preferredTitle) {
    const preferredKey = matchKey(preferredTitle);
    if (preferredKey) {
      const matches = rows.filter(function findPreferredMovie(row) {
        return matchKey(firstCell(row, ["title"])) === preferredKey;
      });
      return matches.length === 1 ? matches[0] : null;
    }
    return rows[0] || null;
  }

  function selectMetadataTvRows(rows, preferredSeriesName, preferredSeriesSku) {
    if (!rows.length) return [];
    const skuKey = skuMatchKey(preferredSeriesSku);
    if (skuKey) {
      const skuMatches = rows.filter(function matchesPreferredSku(row) {
        return skuMatchKey(metadataSku(row)) === skuKey;
      });
      const skuSelectedKey = uniqueSeriesKey(skuMatches);
      if (skuSelectedKey) return tvRowsForSeriesKey(rows, skuSelectedKey);
      if (skuMatches.length) return [];
    }

    const preferredKey = matchKey(preferredSeriesName);
    let selectedKey = "";
    if (preferredKey) {
      const matching = rows.find(function findPreferredTv(row) {
        return matchKey(metadataSeriesName(row)) === preferredKey || matchKey(firstCell(row, ["title"])) === preferredKey;
      });
      if (!matching) return [];
      selectedKey = matchKey(metadataSeriesName(matching) || firstCell(matching, ["title"]));
    } else {
      const firstNamed = rows.find(function hasSeriesName(row) {
        return clean(metadataSeriesName(row));
      }) || rows[0];
      selectedKey = matchKey(metadataSeriesName(firstNamed) || firstCell(firstNamed, ["title"]));
    }

    return tvRowsForSeriesKey(rows, selectedKey);
  }

  function tvRowsForSeriesKey(rows, selectedKey) {
    return rows.filter(function keepSelectedSeries(row) {
      const rowKey = matchKey(metadataSeriesName(row) || firstCell(row, ["title"]));
      const titleKey = matchKey(firstCell(row, ["title"]));
      return rowKey === selectedKey || (isMetadataSeriesLevelRow(row) && titleKey === selectedKey);
    });
  }

  function uniqueSeriesKey(rows) {
    const keys = [];
    rows.forEach(function collectKey(row) {
      const key = matchKey(metadataSeriesName(row) || firstCell(row, ["title"]));
      if (key && keys.indexOf(key) < 0) keys.push(key);
    });
    return keys.length === 1 ? keys[0] : "";
  }

  function movieFromMetadataRow(row) {
    return {
      title: firstCell(row, ["title"]),
      sku: metadataSku(row),
      ...metadataDateFields(row),
      gracenoteId: ""
    };
  }

  function tvSeasonsFromMetadataRows(rows) {
    const seriesRows = rows.filter(isMetadataSeriesLevelRow);
    const seasonRows = rows.filter(isMetadataSeasonRow);
    const episodeRows = uniqueMetadataEpisodeRows(rows.filter(isMetadataEpisodeRow));
    const groups = [];
    const addGroupRow = function addGroupRow(row) {
      const groupSeriesName = metadataSeriesName(row);
      const groupSeasonNumber = numberCell(row, ["season", "seasonNum"]);
      let group = groups.find(function findGroup(candidate) {
        return candidate.seriesName === groupSeriesName && candidate.seasonNumber === groupSeasonNumber;
      });
      if (!group) {
        group = { seriesName: groupSeriesName, seasonNumber: groupSeasonNumber, rows: [] };
        groups.push(group);
      }
      group.rows.push(row);
    };

    if (episodeRows.length) {
      episodeRows.forEach(addGroupRow);
    } else if (seasonRows.length) {
      seasonRows.forEach(addGroupRow);
    } else {
      seriesRows.forEach(addGroupRow);
    }

    return groups.sort(compareSeasonGroups).map(function buildMetadataSeason(group) {
      return tvSeasonFromMetadataRows(group.rows, rows, seriesRows, seasonRows);
    }).filter(Boolean);
  }

  function tvSeasonFromMetadataRows(groupRows, allRows, seriesRows, seasonRows) {
    const firstRow = groupRows[0] || {};
    const firstEpisode = groupRows.find(isMetadataEpisodeRow) || {};
    const seriesName = firstNonBlank([
      metadataSeriesName(firstEpisode),
      metadataSeriesName(firstRow),
      metadataSeriesName(allRows[0] || {})
    ]);
    const seasonNumber = firstNonBlank([
      numberCell(firstEpisode, ["season", "seasonNum"]),
      numberCell(firstRow, ["season", "seasonNum"])
    ]);
    const seriesRow = matchingMetadataSeriesRow(seriesRows, seriesName) || {};
    const seasonRow = matchingMetadataSeasonRow(seasonRows, seriesName, seasonNumber) || (isMetadataSeasonRow(firstRow) ? firstRow : {});
    const dateFields = [seriesRow, seasonRow, firstEpisode, firstRow].map(row => metadataDateFields(row));
    const startDate = firstNonBlank(dateFields.map(fields => fields.startDate));
    const endDate = firstNonBlank(dateFields.map(fields => fields.endDate));
    const seriesSku = metadataSku(seriesRow);
    const seasonSku = metadataSku(seasonRow);
    const episodes = groupRows.filter(isMetadataEpisodeRow).map(function mapMetadataEpisode(row) {
      return {
        seasonNumber,
        seasonSku,
        episodeNumber: metadataEpisodeNumber(row),
        episodeName: firstCell(row, ["title"]),
        episodeSku: metadataSku(row),
        gracenoteEpisodeId: "",
        ...metadataDateFields(row, startDate, endDate)
      };
    }).filter(function keepMetadataEpisode(ep) {
      return ep.episodeNumber || ep.episodeName || ep.episodeSku || ep.startDate || ep.endDate;
    }).sort(compareEpisodes);

    return {
      seriesName,
      seasonNumber,
      seriesSku,
      seasonSku,
      gracenoteShowId: "",
      startDate,
      endDate,
      episodes
    };
  }

  function metadataSeriesName(row) {
    if (!row) return "";
    return firstNonBlank([
      firstCell(row, ["series"]),
      isMetadataSeriesLevelRow(row) ? firstCell(row, ["title"]) : ""
    ]);
  }

  function matchingMetadataSeriesRow(rows, seriesName) {
    const expected = matchKey(seriesName);
    if (!expected) return rows[0] || null;
    const matches = rows.filter(function findSeries(row) {
      return matchKey(metadataSeriesName(row)) === expected || matchKey(firstCell(row, ["title"])) === expected;
    });
    return matches.length === 1 ? matches[0] : null;
  }

  function matchingMetadataSeasonRow(rows, seriesName, seasonNumber) {
    const expectedSeries = matchKey(seriesName);
    const expectedSeason = clean(seasonNumber);
    const matches = rows.filter(function findSeason(row) {
      const rowSeries = matchKey(metadataSeriesName(row));
      const rowSeason = numberCell(row, ["season", "seasonNum"]);
      return (!expectedSeries || rowSeries === expectedSeries) && (!expectedSeason || rowSeason === expectedSeason);
    });
    return matches.length === 1 ? matches[0] : null;
  }

  function uniqueMetadataEpisodeRows(rows) {
    const counts = {};
    rows.forEach(function countRow(row) {
      const key = metadataEpisodeMatchKey(row);
      if (key) counts[key] = (counts[key] || 0) + 1;
    });
    return rows.filter(function keepUnique(row) {
      const key = metadataEpisodeMatchKey(row);
      return !key || counts[key] === 1;
    });
  }

  function metadataEpisodeMatchKey(row) {
    const series = matchKey(metadataSeriesName(row));
    const season = numberCell(row, ["season", "seasonNum"]);
    const episode = metadataEpisodeNumber(row);
    return series && season && episode ? [series, season, episode].join("|") : "";
  }

  function metadataDateFields(row, fallbackStart = "", fallbackEnd = "") {
    const hasVodStart = row.vodstartdate !== undefined;
    const rawStart = hasVodStart ? row.vodstartdate : row.pfpremieredate;
    const rawEnd = row.termenddate;
    const start = coerceToYmd(rawStart, true);
    const end = coerceToYmd(rawEnd, true);
    const startDateNeedsInput = !start && (hasVodStart || !!clean(rawStart));
    const endDateNeedsInput = !end && !!clean(rawEnd);
    return {
      metadataRow: row.sheetRow,
      startDateNeedsInput,
      endDateNeedsInput,
      startDate: start || (startDateNeedsInput ? "" : fallbackStart),
      endDate: end || (endDateNeedsInput ? "" : fallbackEnd)
    };
  }

  function metadataSku(row) {
    return firstCell(row || {}, ["New SKU", "NewSku"]);
  }

  function metadataEpisodeNumber(row) {
    return numberCell(row, ["episode", "episodeNum"]);
  }

  function matchKey(value) {
    return normalizeKey(value);
  }

  function skuMatchKey(value) {
    return clean(value).toLowerCase();
  }

  function movieFromWhatsOnRow(row) {
    return {
      title: firstCell(row, ["titleVod", "title", "name", "assetNameSDVI"]),
      sku: firstCell(row, ["VOD ID SKU CVP", "VOD ID SKU", "idSku_CVP", "idSkuCVP", "idSku", "MPX GUID", "IdGUID", "externalReference", "assetNameSDVI"]),
      gracenoteId: firstCell(row, ["TMSNumber", "idTMS", "RetailerID1", "gracenoteId"])
    };
  }

  function tvSeasonsFromWhatsOnRows(episodeRows, seriesRows, seasonRows, fourDigitEpisodeDigits) {
    const groups = [];
    episodeRows.forEach(function addToGroup(row) {
      const rowSeriesName = firstCell(row, ["titleSeries", "seriesTitle", "parentSeries"]);
      const rowSeasonNumber = whatsOnEpisodeSeason(row, fourDigitEpisodeDigits);
      let group = groups.find(function findGroup(candidate) {
        return candidate.seriesName === rowSeriesName && candidate.seasonNumber === rowSeasonNumber;
      });
      if (!group) {
        group = { seriesName: rowSeriesName, seasonNumber: rowSeasonNumber, rows: [] };
        groups.push(group);
      }
      group.rows.push(row);
    });

    return groups.sort(compareSeasonGroups).map(function buildSeason(group) {
      return tvSeasonFromWhatsOnRows(group.rows, seriesRows, seasonRows, group.seasonNumber, fourDigitEpisodeDigits);
    }).filter(Boolean);
  }

  function compareSeasonGroups(a, b) {
    const seriesCompare = clean(a.seriesName).localeCompare(clean(b.seriesName), undefined, { numeric: true });
    if (seriesCompare) return seriesCompare;
    const aNum = Number(clean(a.seasonNumber));
    const bNum = Number(clean(b.seasonNumber));
    if (!Number.isNaN(aNum) && !Number.isNaN(bNum) && aNum !== bNum) return aNum - bNum;
    return clean(a.seasonNumber).localeCompare(clean(b.seasonNumber), undefined, { numeric: true });
  }

  function tvSeasonFromWhatsOnRows(episodeRows, seriesRows, seasonRows, firstSeasonNumber, fourDigitEpisodeDigits) {
    const firstEpisode = episodeRows[0] || {};
    const firstSeriesName = firstCell(firstEpisode, ["titleSeries", "seriesTitle", "parentSeries"]);
    const seriesRow = matchingRow(seriesRows, ["titleSeries", "seriesTitle", "parentSeries", "titleVod", "title"], firstSeriesName) || seriesRows[0] || {};
    const seasonRow = matchingSeasonRow(seasonRows, firstSeriesName, firstSeasonNumber)
      || (!firstSeasonNumber && seasonRows[0]) || {};
    const seriesName = firstNonBlank([
      firstCell(firstEpisode, ["titleSeries", "seriesTitle", "parentSeries"]),
      firstCell(seriesRow, ["titleSeries", "seriesTitle", "parentSeries", "titleVod", "title"])
    ]);
    const seasonNumber = firstNonBlank([
      firstSeasonNumber,
      numberCell(seasonRow, ["seasonNumber", "season"])
    ]);
    const seriesSku = firstNonBlank([
      firstCell(firstEpisode, ["vodSeriesId (SKU)_CVP", "vodSeriesId_SKU_CVP", "vodSeriesId (SKU)", "vodSeriesId_SKU"]),
      firstCell(seriesRow, ["VOD ID SKU CVP", "VOD ID SKU", "idSku_CVP", "idSku", "vodSeriesId (SKU)_CVP", "vodSeriesId (SKU)", "externalReference"])
    ]);
    const seasonSku = seasonSkuFromRows(firstEpisode, seasonRow);
    const gracenoteShowId = firstNonBlank([
      firstCell(firstEpisode, ["idTMS_series", "RetailerSeriesID", "gracenoteShowId"]),
      showIdFromRow(seriesRow),
      showIdFromRow(firstEpisode)
    ]);
    const episodes = episodeRows.map(function mapEpisode(row) {
      const idTms = firstCell(row, ["TMSNumber", "idTMS", "RetailerEpisodeID1", "gracenoteEpisodeId"]);
      return {
        seasonNumber,
        seasonSku,
        episodeNumber: episodeNumberFromWhatsOnRow(row, seasonNumber, fourDigitEpisodeDigits),
        episodeName: firstCell(row, ["titleEpisode", "episodeTitle", "titleVod", "title"]),
        episodeSku: episodeSkuFromRow(row, seriesSku, seasonSku),
        gracenoteEpisodeId: /^EP/i.test(clean(idTms)) ? idTms : ""
      };
    }).filter(function validEpisode(ep) {
      return ep.episodeNumber || ep.episodeName || ep.episodeSku || ep.gracenoteEpisodeId;
    }).sort(compareEpisodes);

    return {
      seriesName,
      seasonNumber,
      seriesSku,
      seasonSku,
      gracenoteShowId,
      episodes
    };
  }

  function seasonSkuFromRows(firstEpisode, seasonRow) {
    return firstNonBlank([
      firstCell(seasonRow, ["VOD ID SKU CVP", "VOD ID SKU", "idSku_CVP", "idSku", "vodSeasonId (SKU)_CVP", "vodSeasonId_SKU_CVP", "vodSeasonId (SKU)", "vodSeasonId_SKU"]),
      firstCell(firstEpisode, ["vodSeasonId (SKU)_CVP", "vodSeasonId_SKU_CVP", "vodSeasonId (SKU)", "vodSeasonId_SKU"]),
      firstCell(seasonRow, ["externalReference"])
    ]);
  }

  function whatsOnEpisodeCode(row) {
    return numberCell(row, WHATSON_EPISODE_FIELDS);
  }

  function isFourDigitEpisodeCode(code) {
    return /^\d{4}$/.test(code);
  }

  function whatsOnEpisodeSeason(row, episodeDigits) {
    const season = numberCell(row, ["seasonNumber", "season"]);
    const code = whatsOnEpisodeCode(row);
    if (!episodeDigits || !isFourDigitEpisodeCode(code)) return season;

    const decodedSeason = Number(code.slice(0, -episodeDigits));
    const episode = Number(code.slice(-episodeDigits));
    if (decodedSeason < 1 || episode < 1 || (season && Number(season) !== decodedSeason)) {
      const seasonDetail = season ? " (Season column: " + season + ")" : "";
      throw new Error("The selected format does not match WhatsOn episode " + code + seasonDetail + ". Check the Season column or choose the other format.");
    }
    return season || String(decodedSeason);
  }

  function episodeNumberFromWhatsOnRow(row, seasonNumber, fourDigitEpisodeDigits) {
    const raw = whatsOnEpisodeCode(row);
    if (isFourDigitEpisodeCode(raw) && fourDigitEpisodeDigits) return String(Number(raw.slice(-fourDigitEpisodeDigits)));
    const rawNumber = Number(raw);
    const season = Number(seasonNumber);
    if (Number.isInteger(rawNumber) && Number.isInteger(season) && season > 0) {
      const seasonBase = season * 100;
      if (rawNumber > seasonBase && rawNumber < seasonBase + 100) {
        return String(rawNumber - seasonBase);
      }
    }
    return raw;
  }

  function matchingRow(rows, aliases, expected) {
    const expectedValue = clean(expected);
    if (!expectedValue) return null;
    return rows.find(function findRow(row) {
      return firstCell(row, aliases) === expectedValue;
    }) || null;
  }

  function matchingSeasonRow(rows, seriesName, seasonNumber) {
    return rows.find(function findSeason(row) {
      const rowSeriesName = firstCell(row, ["titleSeries", "seriesTitle", "parentSeries"]);
      const rowSeasonNumber = numberCell(row, ["seasonNumber", "season"]);
      return (!clean(seriesName) || rowSeriesName === seriesName) && (!clean(seasonNumber) || rowSeasonNumber === seasonNumber);
    }) || null;
  }

  function episodeSkuFromRow(row, seriesSku, seasonSku) {
    const candidates = [
      { value: firstCell(row, ["VOD ID SKU CVP", "VOD ID SKU"]), strictEpisode: false },
      { value: firstCell(row, ["idSku_CVP", "idSkuCVP"]), strictEpisode: false },
      { value: firstCell(row, ["idSku"]), strictEpisode: false },
      { value: firstCell(row, ["MPX GUID", "IdGUID"]), strictEpisode: true },
      { value: firstCell(row, ["assetNameSDVI"]), strictEpisode: true }
    ];
    for (let i = 0; i < candidates.length; i += 1) {
      const value = clean(candidates[i].value);
      if (/^\d+$/.test(value)) continue;
      if (candidates[i].strictEpisode && !looksEpisodeSpecific(value)) continue;
      if (value && value !== clean(seriesSku) && value !== clean(seasonSku)) return value;
    }
    return "";
  }

  function looksEpisodeSpecific(value) {
    const text = clean(value);
    return /(?:^|[_-])s?\d+[_-]?e\d+(?:[_-]|$)/i.test(text) || /(?:^|[_-])e\d+(?:[_-]|$)/i.test(text) || /^EP/i.test(text);
  }

  function showIdFromRow(row) {
    const id = firstCell(row, ["TMSNumber", "idTMS", "RetailerSeriesID", "gracenoteShowId"]);
    return /^SH/i.test(clean(id)) ? id : "";
  }

  function compareEpisodes(a, b) {
    const aNum = Number(clean(a.episodeNumber));
    const bNum = Number(clean(b.episodeNumber));
    if (!Number.isNaN(aNum) && !Number.isNaN(bNum) && aNum !== bNum) return aNum - bNum;
    return clean(a.episodeNumber).localeCompare(clean(b.episodeNumber), undefined, { numeric: true });
  }

  function firstCell(row, names) {
    for (let i = 0; i < names.length; i += 1) {
      const key = normalizeKey(names[i]);
      if (row[key] === undefined) continue;
      const value = cleanCellValue(row[key]);
      if (value) return value;
    }
    return "";
  }

  function numberCell(row, names) {
    const value = firstCell(row, names);
    return value.replace(/^(\d+)\.0$/, "$1");
  }

  function normalizedCell(row, names) {
    return normalizeKey(firstCell(row, names));
  }

  function firstNonBlank(values) {
    for (let i = 0; i < values.length; i += 1) {
      const value = clean(values[i]);
      if (value) return value;
    }
    return "";
  }

  function normalizeKey(value) {
    return clean(value).toLowerCase().replace(/[^a-z0-9]+/g, "");
  }

  function cleanCellValue(value) {
    const text = clean(value).replace(/^(\d+)\.0$/, "$1");
    return isPlaceholderCell(text) ? "" : text;
  }

  function isPlaceholderCell(value) {
    return ["n/a", "na", "none", "null", "tbd", "-"].indexOf(clean(value).toLowerCase()) >= 0;
  }

  return {
    VERSION,
    VERSION_LABEL,
    buildMovieSheet,
    buildTvSheet,
    convertMatrix,
    importWhatsOnMatrix,
    importMetadataSmartSheetMatrix,
    availFileName,
    inspectMatrix,
    suggestColumnWidths,
    amazonDateToIsoStart,
    amazonDateToIsoEnd,
    isoToAmazonDate,
    coerceToYmd,
    clampYoutubeEnd,
    templates: TEMPLATES
  };
});
