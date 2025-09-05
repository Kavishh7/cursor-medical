import { NextRequest, NextResponse } from 'next/server'
import { authenticateUser, createToken, createRefreshToken } from '@/lib/auth'
import { loginSchema } from '@/lib/validations'
import { validateRequest, createApiSuccess, createApiError } from '@/lib/api'

export async function POST(request: NextRequest) {
  try {
    const { data, error } = await validateRequest(request, loginSchema)
    if (error) return error

    const user = await authenticateUser(data.email, data.password)
    if (!user) {
      return createApiError('Invalid email or password', 401)
    }

    const token = await createToken(user)
    const refreshToken = await createRefreshToken({
      userId: user.id,
      organizationId: user.organizationId,
    })

    const response = createApiSuccess({
      user,
      token,
      refreshToken,
    }, 'Login successful')

    // Set HTTP-only cookies
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60, // 1 hour
    })

    response.cookies.set('refresh-token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    return response
  } catch (error: any) {
    console.error('Login error:', error)
    return createApiError('Internal server error', 500)
  }
}