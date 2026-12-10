/*  Requires: LibraryItem  */

_declareType_6("SuperColliderProgramIndex", false, "ScProgram", ["@Object"], [
  "programList",
], "List");
_declareMethodList_3(["SuperColliderProgramIndex"], "ScProgram", [[
  ["Tree", "superColliderProgramIndexToTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJVHJlZSgKCQkJJ1N1cGVyQ29sbGlkZXJQcm9ncmFtSW5kZXgnLAoJCQlzZWxmLmNhdGVnb3JpZXMuY29sbGVjdCB7IDpjYXRlZ29yeSB8CgkJCQlUcmVlKAoJCQkJCWNhdGVnb3J5LAoJCQkJCXNlbGYuYXV0aG9ycyhjYXRlZ29yeSkuY29sbGVjdCB7IDphdXRob3IgfAoJCQkJCQlUcmVlKAoJCQkJCQkJYXV0aG9yLAoJCQkJCQkJc2VsZi5uYW1lcyhjYXRlZ29yeSwgYXV0aG9yKS5jb2xsZWN0IHsgOm5hbWUgfAoJCQkJCQkJCVRyZWUobmFtZSwgW10pCgkJCQkJCQl9CgkJCQkJCSkKCQkJCQl9CgkJCQkpCgkJCX0KCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Tree_2(
      "SuperColliderProgramIndex",
      _collect_2(
        _categories_1(_self),
        sl.annotateFunction(function (_category) {
          /* Statements */
          return _Tree_2(
            _category,
            _collect_2(
              _authors_2(_self, _category),
              sl.annotateFunction(function (_author) {
                /* Statements */
                return _Tree_2(
                  _author,
                  _collect_2(
                    _names_3(_self, _category, _author),
                    sl.annotateFunction(function (_name) {
                      /* Statements */
                      return _Tree_2(_name, []);
                    }, ["name"]),
                  ),
                );
              }, ["author"]),
            ),
          );
        }, ["category"]),
      ),
    );
  }, ["self"]),
], [
  ["authors"],
  ["self", "category"],
  "eyA6c2VsZiA6Y2F0ZWdvcnkgfAoJCXNlbGYucHJvZ3JhbUxpc3Quc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoWzFdID0gY2F0ZWdvcnkKCQl9CgkJLmNvbGxlY3Qoc2Vjb25kLzEpCgkJLmNvcHlXaXRob3V0SWRlbnRpY2FsRWxlbWVudHMKCQkuc29ydAoJfQ==",
  sl.annotateFunction(function (_self, _category) {
    /* Statements */
    return _sort_1(
      _copyWithoutIdenticalElements_1(
        _collect_2(
          _select_2(
            _programList_1(_self),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _equalsSign_2(_at_2(_each, 1n), _category);
            }, ["each"]),
          ),
          _second_1,
        ),
      ),
    );
  }, ["self", "category"]),
], [
  ["categories"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5wcm9ncmFtTGlzdAoJCS5jb2xsZWN0KGZpcnN0LzEpCgkJLmNvcHlXaXRob3V0SWRlbnRpY2FsRWxlbWVudHMKCQkuc29ydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sort_1(
      _copyWithoutIdenticalElements_1(
        _collect_2(_programList_1(_self), _first_1),
      ),
    );
  }, ["self"]),
], [
  ["names"],
  ["self", "category", "author"],
  "eyA6c2VsZiA6Y2F0ZWdvcnkgOmF1dGhvciB8CgkJc2VsZi5wcm9ncmFtTGlzdC5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2hbMV0gPSBjYXRlZ29yeSAmIHsKCQkJCWVhY2hbMl0gPSBhdXRob3IKCQkJfQoJCX0uY29sbGVjdCh0aGlyZC8xKS5zb3J0Cgl9",
  sl.annotateFunction(function (_self, _category, _author) {
    /* Statements */
    return _sort_1(
      _collect_2(
        _select_2(
          _programList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_at_2(_each, 1n), _category),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_each, 2n), _author);
              }, []),
            );
          }, ["each"]),
        ),
        _third_1,
      ),
    );
  }, ["self", "category", "author"]),
], [
  ["randomElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9ncmFtTGlzdC5yYW5kb21DaG9pY2Uoc3lzdGVtLCBbXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _randomChoice_3(_programList_1(_self), _system, []);
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9ncmFtTGlzdC5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_programList_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ScProgram", [[
  ["SuperColliderProgramIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkU3VwZXJDb2xsaWRlclByb2dyYW1JbmRleChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedSuperColliderProgramIndex_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "ScProgram", [[
  ["parseSuperColliderProgramIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJlID0gUmVndWxhckV4cHJlc3Npb24oJyAtIHwvJyk7CgkJU3VwZXJDb2xsaWRlclByb2dyYW1JbmRleCgKCQkJc2VsZi5saW5lcy5zZWxlY3QoaXNOb3RFbXB0eS8xKS5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJcmUuc3BsaXQoCgkJCQkJZWFjaC5yZXBsYWNlU3RyaW5nKCcuc3AnLCAnJykKCQkJCSkuYXNzZXJ0SXNPZlNpemUoMykKCQkJfQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _re = _RegularExpression_1(" - |/");
    return _SuperColliderProgramIndex_1(
      _collect_2(
        _select_2(_lines_1(_self), _isNotEmpty_1),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _assertIsOfSize_2(
            _split_2(_re, _replaceString_3(_each, ".sp", "")),
            3n,
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "ScProgram", [[
  ["superColliderProgramIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1N1cGVyQ29sbGlkZXJQcm9ncmFtSW5kZXgnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SuperColliderProgramIndex");
  }, ["self"]),
], [
  ["superColliderProgramOracle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1N1cGVyQ29sbGlkZXJQcm9ncmFtT3JhY2xlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SuperColliderProgramOracle");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SuperColliderProgramIndex"],
      ["category", "Music/Synthesis"],
      ["url", "https://rohandrape.net/sw/jssc3/text/SmallHoursPrograms.text"],
      ["mimeType", "text/plain"],
      ["parser", _parseSuperColliderProgramIndex_1],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SuperColliderProgramOracle"],
      ["category", "Music/Synthesis"],
      ["url", "https://rohandrape.net/sw/jssc3/text/SmallHoursOracle.text"],
      ["mimeType", "text/plain"],
      ["parser", _parseSuperColliderProgramIndex_1],
    ]),
  ),
);
