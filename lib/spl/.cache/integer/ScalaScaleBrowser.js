_declareMethodList_3(["SmallKansas"], "ScalaScaleBrowser", [[
  ["ScalaScaleBrowser"],
  ["self", "scalaModenam"],
  "eyA6c2VsZiA6c2NhbGFNb2RlbmFtIHwKCQlsZXQgc2l6ZXMgPSBzY2FsYU1vZGVuYW0uY29sbGVjdCgKCQkJc2l6ZS8xCgkJKS5jb3B5V2l0aG91dElkZW50aWNhbEVsZW1lbnRzCgkJLnNvcnQKCQkuY29sbGVjdCgKCQkJcHJpbnRTdHJpbmcvMQoJCSk7CgkJbGV0IHNlbGVjdGVkU2l6ZSA9IG5pbDsKCQlsZXQgc2VsZWN0ZWRUdW5pbmdTaXplID0gbmlsOwoJCXNlbGYuQ29sdW1uQnJvd3NlcigKCQkJJ1NjYWxhIFNjYWxlIEJyb3dzZXInLAoJCQkndGV4dC9wbGFpbicsCgkJCWZhbHNlLCB0cnVlLCBbMSwgMSwgNF0sIG5pbCwgbmlsCgkJKSB7IDpicm93c2VyIDpwYXRoIHwKCQkJcGF0aC5zaXplLmNhc2VPZihbCgkJCQkwTCAtPiB7CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJ1NpemUvVHVuaW5nU2l6ZS9OYW1lJyk7CgkJCQkJc2l6ZXMKCQkJCX0sCgkJCQkxTCAtPiB7CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJ1NpemUgPSAnICsrIHBhdGhbMUxdKTsKCQkJCQlzZWxlY3RlZFNpemUgOj0gcGF0aFsxTF0ucGFyc2VEZWNpbWFsSW50ZWdlcjsKCQkJCQlzY2FsYU1vZGVuYW0uc2VsZWN0IHsgOmVhY2ggfAoJCQkJCQllYWNoLnNpemUgPSBzZWxlY3RlZFNpemUKCQkJCQl9LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJCWVhY2gudHVuaW5nU2l6ZQoJCQkJCX0uY29weVdpdGhvdXRJZGVudGljYWxFbGVtZW50cy5zb3J0LmNvbGxlY3QoaW50ZWdlclN0cmluZy8xKQoJCQkJfSwKCQkJCTJMIC0+IHsKCQkJCQlicm93c2VyLnNldFN0YXR1cygKCQkJCQkJWwoJCQkJCQkJJ1NpemUgPSAnLCBwYXRoWzFMXSwgJywgJywKCQkJCQkJCSdUdW5pbmdTaXplID0gJywgcGF0aFsyTF0KCQkJCQkJXS5zdHJpbmdKb2luCgkJCQkJKTsKCQkJCQlzZWxlY3RlZFR1bmluZ1NpemUgOj0gcGF0aFsyTF0ucGFyc2VEZWNpbWFsSW50ZWdlcjsKCQkJCQlzY2FsYU1vZGVuYW0uc2VsZWN0IHsgOmVhY2ggfAoJCQkJCQllYWNoLnNpemUgPSBzZWxlY3RlZFNpemUgJiB7CgkJCQkJCQllYWNoLnR1bmluZ1NpemUgPSBzZWxlY3RlZFR1bmluZ1NpemUKCQkJCQkJfQoJCQkJCX0uY29sbGVjdChkZXNjcmlwdGlvbi8xKQoJCQkJfSwKCQkJCTNMIC0+IHsKCQkJCQlsZXQgbW9kZW5hbSA9IHNjYWxhTW9kZW5hbS5kZXRlY3QgeyA6ZWFjaCB8CgkJCQkJCWVhY2guZGVzY3JpcHRpb24gPSBwYXRoWzNMXQoJCQkJCX07CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMocGF0aFszTF0pOwoJCQkJCVsKCQkJCQkJbW9kZW5hbS5wcmludFN0cmluZywKCQkJCQkJbW9kZW5hbS50dW5pbmdJbmRpY2VzLnByaW50U3RyaW5nCgkJCQkJXS51bmxpbmVzCgkJCQl9CgkJCV0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _scalaModenam) {
    /* Statements */
    let _sizes = _collect_2(
      _sort_1(
        _copyWithoutIdenticalElements_1(_collect_2(_scalaModenam, _size_1)),
      ),
      _printString_1,
    );
    let _selectedSize = null;
    let _selectedTuningSize = null;
    return _ColumnBrowser_9(
      _self,
      "Scala Scale Browser",
      "text/plain",
      false,
      true,
      [1n, 1n, 4n],
      null,
      null,
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(_browser, "Size/TuningSize/Name");
              return _sizes;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _plusSignPlusSign_2("Size = ", _at_2(_path, 1n)),
              );
              _selectedSize = _parseDecimalInteger_1(_at_2(_path, 1n));
              return _collect_2(
                _sort_1(
                  _copyWithoutIdenticalElements_1(
                    _collect_2(
                      _select_2(
                        _scalaModenam,
                        sl.annotateFunction(function (_each) {
                          /* Statements */
                          return _equalsSign_2(_size_1(_each), _selectedSize);
                        }, ["each"]),
                      ),
                      sl.annotateFunction(function (_each) {
                        /* Statements */
                        return _tuningSize_1(_each);
                      }, ["each"]),
                    ),
                  ),
                ),
                _integerString_1,
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _stringJoin_1([
                  "Size = ",
                  _at_2(_path, 1n),
                  ", ",
                  "TuningSize = ",
                  _at_2(_path, 2n),
                ]),
              );
              _selectedTuningSize = _parseDecimalInteger_1(_at_2(_path, 2n));
              return _collect_2(
                _select_2(
                  _scalaModenam,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _ampersand_2(
                      _equalsSign_2(_size_1(_each), _selectedSize),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _equalsSign_2(
                          _tuningSize_1(_each),
                          _selectedTuningSize,
                        );
                      }, []),
                    );
                  }, ["each"]),
                ),
                _description_1,
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              let _modenam = _detect_2(
                _scalaModenam,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _equalsSign_2(_description_1(_each), _at_2(_path, 3n));
                }, ["each"]),
              );
              _setStatus_2(_browser, _at_2(_path, 3n));
              return _unlines_1([
                _printString_1(_modenam),
                _printString_1(_tuningIndices_1(_modenam)),
              ]);
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self", "scalaModenam"]),
]]);
_declareType_6(
  "ScalaScaleBrowser",
  false,
  "ScalaScaleBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["ScalaScaleBrowser"], "ScalaScaleBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzeXN0ZW0ucmVxdWVzdExpYnJhcnlJdGVtKAoJCQknU2NhbGFTY2FsZUFyY2hpdmUnCgkJKS50aGVuIHsgOmFuc3dlciB8CgkJCXNtYWxsS2Fuc2FzLmFkZEZyYW1lKAoJCQkJc21hbGxLYW5zYXMuU2NhbGFTY2FsZUJyb3dzZXIoYW5zd2VyKSwKCQkJCWV2ZW50CgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _requestLibraryItem_2(_system, "ScalaScaleArchive"),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _addFrame_3(
          _smallKansas,
          _ScalaScaleBrowser_2(_smallKansas, _answer),
          _event,
        );
      }, ["answer"]),
    );
  }, ["self", "smallKansas", "event"]),
]]);
