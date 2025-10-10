from __future__ import annotations

import math
from dataclasses import dataclass, field
from typing import Optional, List

import numpy as np


@dataclass
class LinearRegressionGD:
    learning_rate: float = 0.01
    epochs: int = 1000
    batch_size: Optional[int] = None  # None or <=0 => full-batch
    fit_intercept: bool = True
    standardize: bool = True
    tolerance: Optional[float] = None  # stop if loss improvement < tolerance
    random_state: Optional[int] = None
    verbose: bool = False

    # Fitted attributes
    weights_: Optional[np.ndarray] = field(init=False, default=None)
    feature_means_: Optional[np.ndarray] = field(init=False, default=None)
    feature_stds_: Optional[np.ndarray] = field(init=False, default=None)
    n_features_in_: Optional[int] = field(init=False, default=None)
    loss_history_: List[float] = field(init=False, default_factory=list)

    def _prepare_features(self, X: np.ndarray, *, fit: bool) -> np.ndarray:
        X = np.asarray(X, dtype=float)
        if X.ndim != 2:
            raise ValueError("X must be a 2D array")
        if fit:
            self.n_features_in_ = X.shape[1]
            if self.standardize:
                means = X.mean(axis=0)
                stds = X.std(axis=0, ddof=0)
                # Avoid division by zero: replace zeros with 1.0
                stds = np.where(stds == 0.0, 1.0, stds)
                self.feature_means_ = means
                self.feature_stds_ = stds
                X_proc = (X - means) / stds
            else:
                self.feature_means_ = None
                self.feature_stds_ = None
                X_proc = X.copy()
        else:
            if self.n_features_in_ is None:
                raise RuntimeError("Model is not fitted yet.")
            if X.shape[1] != self.n_features_in_:
                raise ValueError(
                    f"X has {X.shape[1]} features, expected {self.n_features_in_}"
                )
            if self.standardize:
                if self.feature_means_ is None or self.feature_stds_ is None:
                    raise RuntimeError("Standardization stats not available.")
                X_proc = (X - self.feature_means_) / self.feature_stds_
            else:
                X_proc = X.copy()

        if self.fit_intercept:
            ones = np.ones((X_proc.shape[0], 1), dtype=float)
            X_aug = np.hstack([ones, X_proc])
        else:
            X_aug = X_proc
        return X_aug

    def _compute_loss(self, X_aug: np.ndarray, y: np.ndarray) -> float:
        preds = X_aug @ self.weights_
        errors = preds - y
        loss = float((errors @ errors) / X_aug.shape[0])  # MSE
        return loss

    def fit(self, X: np.ndarray, y: np.ndarray) -> "LinearRegressionGD":
        rng = np.random.default_rng(self.random_state)

        X = np.asarray(X, dtype=float)
        y = np.asarray(y, dtype=float).reshape(-1)
        if X.shape[0] != y.shape[0]:
            raise ValueError("X and y must have the same number of rows")

        X_aug = self._prepare_features(X, fit=True)
        n_samples, n_params = X_aug.shape

        # Initialize weights to zeros for stability
        self.weights_ = np.zeros(n_params, dtype=float)
        self.loss_history_.clear()

        use_full_batch = (
            self.batch_size is None or self.batch_size <= 0 or self.batch_size >= n_samples
        )

        for epoch in range(self.epochs):
            if use_full_batch:
                # Full-batch gradient descent
                preds = X_aug @ self.weights_
                errors = preds - y
                gradient = (2.0 / n_samples) * (X_aug.T @ errors)
                self.weights_ -= self.learning_rate * gradient
            else:
                # Mini-batch gradient descent
                indices = rng.permutation(n_samples)
                for start in range(0, n_samples, self.batch_size):
                    end = min(start + self.batch_size, n_samples)
                    batch_idx = indices[start:end]
                    X_b = X_aug[batch_idx]
                    y_b = y[batch_idx]
                    preds = X_b @ self.weights_
                    errors = preds - y_b
                    gradient = (2.0 / X_b.shape[0]) * (X_b.T @ errors)
                    self.weights_ -= self.learning_rate * gradient

            # Track loss and apply early stopping if requested
            loss = self._compute_loss(X_aug, y)
            self.loss_history_.append(loss)

            if self.verbose and (epoch % max(1, self.epochs // 10) == 0 or epoch == self.epochs - 1):
                print(f"Epoch {epoch+1}/{self.epochs} - MSE: {loss:.6f}")

            if self.tolerance is not None and len(self.loss_history_) > 1:
                improvement = self.loss_history_[-2] - self.loss_history_[-1]
                if improvement >= 0.0 and improvement < self.tolerance:
                    break

        return self

    def predict(self, X: np.ndarray) -> np.ndarray:
        if self.weights_ is None:
            raise RuntimeError("Model is not fitted yet.")
        X_aug = self._prepare_features(X, fit=False)
        return X_aug @ self.weights_

    def score(self, X: np.ndarray, y: np.ndarray) -> float:
        y = np.asarray(y, dtype=float).reshape(-1)
        preds = self.predict(X)
        ss_res = float(((y - preds) ** 2).sum())
        y_mean = float(y.mean())
        ss_tot = float(((y - y_mean) ** 2).sum())
        if ss_tot == 0.0:
            return 1.0 if ss_res == 0.0 else 0.0
        return 1.0 - ss_res / ss_tot
