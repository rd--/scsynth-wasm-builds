_declareType_6("PerspectiveDrawing", false, "PerspectiveDrawing", ["@Object"], [
  "geometryList",
  "metadata",
], "List");
_declareMethodList_3(["PerspectiveDrawing"], "PerspectiveDrawing", [[
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHByb2plY3Rpb24gPSBzZWxmLm1ldGFkYXRhWydwcm9qZWN0aW9uJ107CgkJTGluZURyYXdpbmcoCgkJCXNlbGYuZ2VvbWV0cnlMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLnByb2plY3QocHJvamVjdGlvbikKCQkJfSwKCQkJc2VsZi5tZXRhZGF0YQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _projection = _at_2(_metadata_1(_self), "projection");
    return _LineDrawing_2(
      _collect_2(
        _geometryList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _project_2(_each, _projection);
        }, ["each"]),
      ),
      _metadata_1(_self),
    );
  }, ["self"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaW5lRHJhd2luZy5kcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_LineDrawing_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "PerspectiveDrawing", [[
  ["PerspectiveDrawing"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJdW5jaGVja2VkUGVyc3BlY3RpdmVEcmF3aW5nKAoJCQlzZWxmLmZsYXR0ZW4sCgkJCW9wdGlvbnMKCQkpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _uncheckedPerspectiveDrawing_2(_flatten_1(_self), _options);
  }, ["self", "options"]),
], [
  ["PerspectiveDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVyc3BlY3RpdmVEcmF3aW5nKAoJCQlzZWxmLAoJCQkoCgkJCQlwcm9qZWN0aW9uOiBBeG9ub21ldHJpY1Byb2plY3Rpb24oCgkJCQkJMS82LnBpLCAwLjAsIDAuMCwKCQkJCQkwLjUsIDEuMCwgLTEuMAoJCQkJKSwKCQkJCWhlaWdodDogMTAwLjAKCQkJKQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PerspectiveDrawing_2(
      _self,
      _Record_1([[
        "projection",
        _AxonometricProjection_6(
          _pi_1(_Fraction_2(1n, 6n)),
          0.0,
          0.0,
          0.5,
          1.0,
          -1.0,
        ),
      ], ["height", 100.0]]),
    );
  }, ["self"]),
]]);
