_declareType_6("FilePath", false, "FilePath", ["@Object", "@Store", "@Equal"], [
  "pathString",
], null);
_declareMethodList_3(["FilePath"], "FilePath", [[
  ["Url", "fileUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLmZpbGVVcmwKCX0=",
  function (_self) {
    return _fileUrl_1(_pathString_1(_self));
  },
], [
  ["absolutePathString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhdGggPSBzZWxmLnBhdGhTdHJpbmc7CgkJcGF0aC5wYXRoSXNBYnNvbHV0ZS5pZiB7CgkJCXBhdGgKCQl9IHsKCQkJc2VsZi5lcnJvcignYWJzb2x1dGVQYXRoU3RyaW5nJykKCQl9Cgl9",
  function (_self) {
    let _path = _pathString_1(_self);
    return _if_3(_pathIsAbsolute_1(_path), function () {
      return _path;
    }, function () {
      return _error_2(_self, "absolutePathString");
    });
  },
], [
  ["baseName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLnBhdGhCYXNlTmFtZQoJfQ==",
  function (_self) {
    return _pathBaseName_1(_pathString_1(_self));
  },
], [
  ["directory"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLnBhdGhEaXJlY3RvcnkKCX0=",
  function (_self) {
    return _pathDirectory_1(_pathString_1(_self));
  },
], [
  ["directoryExists"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmRpcmVjdG9yeUV4aXN0cyhzZWxmLnBhdGhTdHJpbmcpCgl9",
  function (_self) {
    return _directoryExists_2(_system, _pathString_1(_self));
  },
], [
  ["extension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLnBhdGhFeHRlbnNpb24KCX0=",
  function (_self) {
    return _pathExtension_1(_pathString_1(_self));
  },
], [
  ["fileExists"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmZpbGVFeGlzdHMoc2VsZi5wYXRoU3RyaW5nKQoJfQ==",
  function (_self) {
    return _fileExists_2(_system, _pathString_1(_self));
  },
], [
  ["fileInformation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmZpbGVJbmZvcm1hdGlvbihzZWxmLnBhdGhTdHJpbmcpCgl9",
  function (_self) {
    return _fileInformation_2(_system, _pathString_1(_self));
  },
], [
  ["makeDirectory"],
  ["self", "recursive", "mode"],
  "eyA6c2VsZiA6cmVjdXJzaXZlIDptb2RlIHwKCQlzeXN0ZW0ubWFrZURpcmVjdG9yeShzZWxmLnBhdGhTdHJpbmcsIHJlY3Vyc2l2ZSwgbW9kZSkKCX0=",
  function (_self, _recursive, _mode) {
    return _makeDirectory_4(_system, _pathString_1(_self), _recursive, _mode);
  },
], [
  ["modificationTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm1vZGlmaWNhdGlvblRpbWUoc2VsZi5wYXRoU3RyaW5nKQoJfQ==",
  function (_self) {
    return _modificationTime_2(_system, _pathString_1(_self));
  },
], [
  ["readBinaryFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlYWRCaW5hcnlGaWxlKHNlbGYucGF0aFN0cmluZykKCX0=",
  function (_self) {
    return _readBinaryFile_2(_system, _pathString_1(_self));
  },
], [
  ["readDirectoryFileNames"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlYWREaXJlY3RvcnlGaWxlTmFtZXMoc2VsZi5wYXRoU3RyaW5nKS5jb2xsZWN0KEZpbGVQYXRoLzEpCgl9",
  function (_self) {
    return _collect_2(
      _readDirectoryFileNames_2(_system, _pathString_1(_self)),
      _FilePath_1,
    );
  },
], [
  ["readTextFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlYWRUZXh0RmlsZShzZWxmLnBhdGhTdHJpbmcpCgl9",
  function (_self) {
    return _readTextFile_2(_system, _pathString_1(_self));
  },
], [
  ["removeDirectory"],
  ["self", "recursive"],
  "eyA6c2VsZiA6cmVjdXJzaXZlIHwKCQlzeXN0ZW0ucmVtb3ZlRGlyZWN0b3J5KHNlbGYucGF0aFN0cmluZywgcmVjdXJzaXZlKQoJfQ==",
  function (_self, _recursive) {
    return _removeDirectory_3(_system, _pathString_1(_self), _recursive);
  },
], [
  ["removeFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlbW92ZUZpbGUoc2VsZi5wYXRoU3RyaW5nKQoJfQ==",
  function (_self) {
    return _removeFile_2(_system, _pathString_1(_self));
  },
], [
  ["replaceExtension"],
  ["self", "existing", "replacement"],
  "eyA6c2VsZiA6ZXhpc3RpbmcgOnJlcGxhY2VtZW50IHwKCQlGaWxlUGF0aCgKCQkJc2VsZi5wYXRoU3RyaW5nLnN0cmluZ1JlcGxhY2UoCgkJCQlleGlzdGluZyAtPiByZXBsYWNlbWVudAoJCQkpCgkJKQoJfQ==",
  function (_self, _existing, _replacement) {
    return _FilePath_1(
      _stringReplace_2(
        _pathString_1(_self),
        _hyphenMinusGreaterThanSign_2(_existing, _replacement),
      ),
    );
  },
], [
  ["stem"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLnBhdGhTdGVtCgl9",
  function (_self) {
    return _pathStem_1(_pathString_1(_self));
  },
], [
  ["writeBinaryFile"],
  ["self", "data"],
  "eyA6c2VsZiA6ZGF0YSB8CgkJc3lzdGVtLndyaXRlQmluYXJ5RmlsZShzZWxmLnBhdGhTdHJpbmcsIGRhdGEpCgl9",
  function (_self, _data) {
    return _writeBinaryFile_3(_system, _pathString_1(_self), _data);
  },
], [
  ["writeTextFile"],
  ["self", "data"],
  "eyA6c2VsZiA6ZGF0YSB8CgkJc3lzdGVtLndyaXRlVGV4dEZpbGUoc2VsZi5wYXRoU3RyaW5nLCBkYXRhKQoJfQ==",
  function (_self, _data) {
    return _writeTextFile_3(_system, _pathString_1(_self), _data);
  },
]]);
_declareMethodList_3(["List"], "FilePath", [[
  ["readTextFileList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlYWRUZXh0RmlsZUxpc3QoCgkJCXNlbGYuY29sbGVjdChhYnNvbHV0ZVBhdGhTdHJpbmcvMSkKCQkpCgl9",
  function (_self) {
    return _readTextFileList_2(
      _system,
      _collect_2(_self, _absolutePathString_1),
    );
  },
]]);
_declareMethodList_3(["String"], "FilePath", [[
  ["FilePath"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3RmlsZVBhdGgoKS5pbml0aWFsaXplU2xvdHMoc2VsZikKCX0=",
  function (_self) {
    return _initializeSlots_2(_newFilePath_0(), _self);
  },
], [
  ["pathBaseName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2MucGF0aEJhc2VOYW1lKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return sc.pathBaseName(p1);
  },
], [
  ["pathDirectory"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2MucGF0aERpcmVjdG9yeShwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sc.pathDirectory(p1);
  },
], [
  ["pathExtension"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2MucGF0aEV4dGVuc2lvbihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sc.pathExtension(p1);
  },
], [
  ["pathIsAbsolute"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNjLnBhdGhJc0Fic29sdXRlKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return sc.pathIsAbsolute(p1);
  },
], [
  ["pathNormalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2MucGF0aE5vcm1hbGl6ZShwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sc.pathNormalize(p1);
  },
], [
  ["pathStem"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2MucGF0aFN0ZW0ocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return sc.pathStem(p1);
  },
], [
  ["splFilePath"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmlsZVBhdGgoc3lzdGVtLnNwbEZpbGVOYW1lKHNlbGYpKQoJfQ==",
  function (_self) {
    return _FilePath_1(_splFileName_2(_system, _self));
  },
]]);
_declareMethodList_3(["List"], "FilePath", [[
  ["pathJoin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZ1tdKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBzYy5wYXRoSm9pbihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sc.pathJoin(p1);
  },
]]);
